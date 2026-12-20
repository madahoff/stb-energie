import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react-swc";
import { build, type Plugin, type ResolvedConfig } from "vite";

const HEAD_REGION = /<!--seo:start-->[\s\S]*<!--seo:end-->/;
const ROOT = '<div id="root"></div>';

/**
 * Génère, après le build, un fichier HTML complet par page ainsi que le sitemap
 * et la page 404. Une erreur interrompt le build : le site en ligne est conservé.
 */
export const prerender = (): Plugin => {
  let config: ResolvedConfig;

  return {
    name: "stb-prerender",
    apply: "build",
    enforce: "post",
    configResolved(resolved) {
      config = resolved;
    },
    closeBundle: {
      sequential: true,
      order: "post",
      async handler() {
        const outDir = path.resolve(config.root, config.build.outDir);
        const tmpDir = path.resolve(config.root, "node_modules/.prerender");

        await build({
          configFile: false,
          root: config.root,
          mode: config.mode,
          logLevel: "warn",
          plugins: [react()],
          resolve: { alias: { "@": path.resolve(config.root, "src") } },
          ssr: { noExternal: ["react-helmet-async"] },
          build: {
            ssr: "src/entry-prerender.tsx",
            outDir: tmpDir,
            emptyOutDir: true,
            copyPublicDir: false,
            rollupOptions: { output: { entryFileNames: "entry.mjs", chunkFileNames: "[name]-[hash].mjs" } },
          },
        });

        const entry = await import(pathToFileURL(path.join(tmpDir, "entry.mjs")).href);
        const template = await readFile(path.join(outDir, "index.html"), "utf8");
        if (!HEAD_REGION.test(template) || !template.includes(ROOT)) {
          throw new Error("index.html : repères de prérendu introuvables");
        }

        const writePage = async (url: string, file: string) => {
          const { html, head } = await entry.render(url);
          if (!html.includes("<h1")) throw new Error(`Prérendu incomplet : ${url}`);
          const target = path.join(outDir, file);
          await mkdir(path.dirname(target), { recursive: true });
          await writeFile(
            target,
            template.replace(HEAD_REGION, () => head).replace(ROOT, () => `<div id="root">${html}</div>`),
          );
        };

        for (const url of [...entry.indexedPaths, ...entry.unlistedPaths]) {
          await writePage(url, url === "/" ? "index.html" : `${url.slice(1)}.html`);
        }
        await writePage("/404", "404.html");

        const urls = entry.indexedPaths.map((url: string) => `  <url><loc>${entry.absoluteUrl(url)}</loc></url>`);
        await writeFile(
          path.join(outDir, "sitemap.xml"),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
        );

        await rm(tmpDir, { recursive: true, force: true });
        config.logger.info(`✓ ${urls.length} pages prérendues et ajoutées au sitemap`);
      },
    },
  };
};
