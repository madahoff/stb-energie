import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import Seo from '@/components/seo/Seo';
import { Button } from '@/components/ui/button';
import { SITE, absoluteUrl } from '@/config/site';
import { getService, servicePath, services } from '@/data/services';
import NotFound from './NotFound';

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <NotFound />;

  const path = servicePath(service.slug);
  const related = services.filter((s) => s.category === service.category && s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <Seo
        title={service.seoTitle}
        description={service.seoDescription}
        path={path}
        breadcrumbs={[
          { name: 'Services', path: '/services' },
          { name: service.title, path },
        ]}
        jsonLd={[
          {
            '@type': 'Service',
            name: service.heading,
            description: service.seoDescription,
            url: absoluteUrl(path),
            provider: { '@id': `${SITE.url}/#entreprise` },
            areaServed: { '@type': 'AdministrativeArea', name: SITE.address.region },
          },
        ]}
      />
      <Layout>
        {/* Hero section */}
        <section className="bg-primary py-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-accent/10 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-stb-navy-light/50 translate-y-1/2 -translate-x-1/2" />
          <div className="container-custom relative z-10">
            <nav aria-label="Fil d'Ariane" className="mb-8">
              <ol className="flex flex-wrap items-center justify-center gap-2 text-sm text-primary-foreground/70">
                <li><Link to="/" className="hover:text-accent transition-colors">Accueil</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link to="/services" className="hover:text-accent transition-colors">Services</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-primary-foreground">{service.title}</li>
              </ol>
            </nav>
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">{service.heading}</h1>
              <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
                À Salon-de-Provence, Marseille et dans toute la région PACA.
              </p>
            </div>
          </div>
        </section>

        {/* Présentation */}
        <section className="section-padding bg-background">
          <div className="container-custom grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Notre <span className="text-accent">intervention</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                {service.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button variant="accent" size="lg" asChild className="rounded-full">
                  <Link to="/contact" className="gap-2">
                    Demander un rendez-vous
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button variant="navy" size="lg" asChild className="rounded-full">
                  <a href={`tel:${SITE.telephone}`} className="gap-2">
                    <Phone className="w-5 h-5" />
                    06 52 55 62 09
                  </a>
                </Button>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-stb-sm border border-border/50">
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-6">
                <service.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="text-xl font-bold text-card-foreground mb-4">Nos prestations</h2>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Questions fréquentes */}
        <section className="section-padding bg-secondary/50">
          <div className="container-custom max-w-4xl">
            <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
              Questions <span className="text-accent">fréquentes</span>
            </h2>
            <div className="space-y-6">
              {service.faq.map((item) => (
                <div key={item.question} className="bg-card rounded-2xl p-8 shadow-stb-sm border border-border/50">
                  <h3 className="text-lg font-bold text-card-foreground mb-3">{item.question}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services associés */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
              Nos autres <span className="text-accent">services</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={servicePath(item.slug)}
                  className="group bg-card rounded-2xl p-8 shadow-stb-sm hover:shadow-stb-md transition-shadow border border-border/50"
                >
                  <item.icon className="w-8 h-8 text-accent mb-4" />
                  <h3 className="text-lg font-bold text-card-foreground mb-2 group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default ServiceDetail;
