import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import type { HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import AppProviders from "./AppProviders";
import ScrollToTop from "./components/layout/ScrollToTop";
import { absoluteUrl } from "./config/site";
import { indexedPaths, unlistedPaths } from "./config/paths";
import AppRoutes from "./routes";

export { absoluteUrl, indexedPaths, unlistedPaths };

/** Rend une page complète, chargement différé compris. */
export const render = async (url: string) => {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const html = await new Promise<string>((resolve, reject) => {
    let output = "";
    const sink = new Writable({
      write(chunk, _encoding, callback) {
        output += chunk.toString();
        callback();
      },
      final(callback) {
        resolve(output);
        callback();
      },
    });
    sink.setDefaultEncoding("utf8");

    const stream = renderToPipeableStream(
      <AppProviders helmetContext={helmetContext}>
        <StaticRouter location={url}>
          <ScrollToTop />
          <AppRoutes />
        </StaticRouter>
      </AppProviders>,
      {
        progressiveChunkSize: Number.POSITIVE_INFINITY,
        onAllReady: () => stream.pipe(sink),
        onError: reject,
      },
    );
  });

  const { helmet } = helmetContext;
  if (!helmet) throw new Error(`Aucune métadonnée pour ${url}`);

  const head = [helmet.title, helmet.meta, helmet.link, helmet.script]
    .map((tag) => tag.toString())
    .join("\n    ");

  return { html, head };
};
