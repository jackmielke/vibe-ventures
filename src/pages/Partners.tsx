import { useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SponsorForm } from "@/components/SponsorForm";

const Partners = () => {
  // Basic SEO tags without extra deps
  useEffect(() => {
    const title = "Partner with us | Vibe Code Residency";
    const description = "Co-create the Vibe Code Residency in Patagonia: a living lab at the edge of the world. Partner with us to help bring this to life.";
    const canonicalHref = `${window.location.origin}/partners`;

    document.title = title;

    // Meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalHref);

    // JSON-LD (Project/Organization blend)
    const ldId = 'ld-json-partners';
    let ld = document.getElementById(ldId) as HTMLScriptElement | null;
    if (!ld) {
      const script = document.createElement('script') as HTMLScriptElement;
      script.id = ldId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
      ld = script;
    } else if (ld.tagName !== 'SCRIPT') {
      // Replace non-script element with proper script tag
      const script = document.createElement('script') as HTMLScriptElement;
      script.id = ldId;
      script.type = 'application/ld+json';
      document.head.replaceChild(script, ld);
      ld = script;
    }
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Project',
      name: 'Vibe Code Residency',
      url: canonicalHref,
      description,
      location: {
        '@type': 'Place',
        name: 'San Martín de los Andes, Argentina',
      },
      sponsor: {
        '@type': 'Organization',
        name: 'Edge City',
      },
    };
    (ld as HTMLScriptElement).textContent = JSON.stringify(jsonLd);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="relative overflow-hidden">
        {/* Hero background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=2070&auto=format')",
          }}
          aria-hidden
        />

        <div className="relative z-10 container mx-auto px-4 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl mx-auto text-center text-foreground"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Partner with us
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
              We’re inviting the right partners to help bring the Vibe Code Residency to life — a living lab for builders exploring modern creation with AI, community, and crypto in a society incubator of Edge City. If this resonates, let’s co-create the narrative and the proof together.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-10">
              <Button
                variant="default"
                size="lg"
                className="text-base px-6 py-3 h-auto"
                onClick={() =>
                  (window.location.href =
                    'mailto:Jackseymielke@gmail.com?subject=Partner%20Inquiry%20-%20Vibe%20Code%20Residency')
                }
              >
                Email Jack
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-base px-6 py-3 h-auto"
                onClick={() => (window.location.href = 'https://calendly.com/jackcmielke')}
              >
                Book a call
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="text-base px-6 py-3 h-auto"
                onClick={() => (window.location.href = '/gallery')}
              >
                Proof of Vibe →
              </Button>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15 }}
              className="prose prose-invert prose-lg max-w-3xl mx-auto text-left"
            >
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground">What we’re co-creating</h2>
              <p className="text-muted-foreground">
                A month-long residency in Patagonia for 10 bold builders. It’s not a retreat — it’s a frontier lab. No fixed tiers. No rigid packages. Just clear collaboration around what matters: courage, creation, and culture. We’ll shape the specifics together.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-3">How we’ll partner</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Align on objectives (brand, product, community, culture)</li>
              <li>Co-design meaningful placements and participation</li>
              <li>Document the story — honest, beautiful, and useful</li>
              <li>Measure what matters (reach, resonance, relationships)</li>
            </ul>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-lg border border-border p-6 bg-card/60 backdrop-blur-sm">
              <h3 className="font-semibold text-lg mb-2">Talk to us</h3>
              <p className="text-sm text-muted-foreground mb-4">Prefer a quick call? Grab a slot on the calendar.</p>
              <Button
                variant="default"
                onClick={() => (window.location.href = 'https://calendly.com/jackcmielke')}
              >
                Book a call
              </Button>
            </div>
            <div className="rounded-lg border border-border p-6 bg-card/60 backdrop-blur-sm">
              <h3 className="font-semibold text-lg mb-2">Email works too</h3>
              <p className="text-sm text-muted-foreground mb-4">Share a bit about what you’re imagining and we’ll respond fast.</p>
              <Button
                variant="outline"
                onClick={() =>
                  (window.location.href =
                    'mailto:Jackseymielke@gmail.com?subject=Partner%20Inquiry%20-%20Vibe%20Code%20Residency')
                }
              >
                Email Jack
              </Button>
            </div>
          </div>

          <div className="mt-12">
            <SponsorForm />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Partners;
