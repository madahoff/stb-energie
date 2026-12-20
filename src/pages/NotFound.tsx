import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import Seo from '@/components/seo/Seo';
import { Button } from '@/components/ui/button';

const NotFound = () => (
  <>
    <Seo
      title="Page introuvable | STB énergie"
      description="La page demandée n'existe pas ou a été déplacée."
      noindex
    />
    <Layout>
      <section className="section-padding bg-background">
        <div className="container-custom text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground">
            404 - Page <span className="text-accent">introuvable</span>
          </h1>
          <p className="mb-8 text-lg text-muted-foreground">
            La page demandée n'existe pas ou a été déplacée.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button variant="accent" size="lg" asChild className="rounded-full">
              <Link to="/">Retour à l'accueil</Link>
            </Button>
            <Button variant="navy" size="lg" asChild className="rounded-full">
              <Link to="/services">Voir nos services</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  </>
);

export default NotFound;
