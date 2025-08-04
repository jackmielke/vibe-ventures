export function Location() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Location
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mb-8"></div>
            
            <div className="space-y-6">
              <p className="text-xl text-foreground leading-relaxed">
                <a 
                  href="https://www.google.com/search?q=san+martin+de+los+andes&sca_esv=fd9de876da70e2b5&sxsrf=AE3TifOxnWeFZy7TJ6hwILjg2wVDeBCw1A:1754328770073&udm=50&fbs=AIIjpHxU7SXXniUZfeShr2fp4giZ1Y6MJ25_tmWITc7uy4KIeuyr9ljWioGWIw0oasFed3q5v-jrTO4UFmLjWc-eQrSDfo3oBwWxpTkPYVimBrdYKzFNIAphV4q9ZrauhPOQOi21d7RqhUvRH3ks3pbwrk6tIRXBnS4mqIyyikSV59SRSJAkNLMOYpLK8jycWtx3Mu_RgSj1BTlNrYE3qtNK5WG_w-P3zw&aep=1&ntc=1&sa=X&ved=2ahUKEwiLgaP51_GOAxWkFTQIHS6fFJYQ2J8OegQICRAD&biw=1651&bih=1116&dpr=1.34&mstk=AUtExfAaCW4ArlQ0DIxpL0W3a9ZZuDVrsMPb5ZPFtym8-l6fJrSyguiZl1MyVpLDMn7MGMtFj_mgMk4MELX4RxSL_EgtL3hgthv2-MgYS89NOz3yeGQJvAZrhYa0ovJoIYIPhOrrPsA7o5veFsr62Dqp54vvyhoQ01dToGu3VwjvtCOgt5S4EozwNnMlXb8tRfFJ09yW3f9AyCFHXMDitROK3b4leFUWw19KLTFqQInXO1ch6k7pQa-nXNTPuayGBx_dTolJorwgwmiMwU3WNbI83FEIL_0zzGiLjTXTffmL94YeWPgVDLYrT8HcG8mKUVSfQ5LIn8byFIPnIQ&csuir=1&mtid=zu6QaKyDBpD10PEPzJ2T2Qs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary hover:text-primary/80 transition-colors underline decoration-2 underline-offset-2"
                >
                  San Martín de los Andes
                </a> is a charming mountain town in Patagonia, Argentina, known for its stunning natural beauty, outdoor activities, and relaxed atmosphere.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                The perfect setting for creative work and community building, surrounded by pristine lakes, snow-capped mountains, and endless opportunities for inspiration.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="text-center p-4 bg-card border border-border rounded-xl">
                  <div className="text-2xl mb-2">🏔️</div>
                  <div className="text-sm font-medium">Andes Mountains</div>
                </div>
                <div className="text-center p-4 bg-card border border-border rounded-xl">
                  <div className="text-2xl mb-2">🏞️</div>
                  <div className="text-sm font-medium">Pristine Lakes</div>
                </div>
                <div className="text-center p-4 bg-card border border-border rounded-xl">
                  <div className="text-2xl mb-2">🌲</div>
                  <div className="text-sm font-medium">Ancient Forests</div>
                </div>
                <div className="text-center p-4 bg-card border border-border rounded-xl">
                  <div className="text-2xl mb-2">🎿</div>
                  <div className="text-sm font-medium">Adventure Sports</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl overflow-hidden border border-border">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="text-6xl">🗺️</div>
                  <div className="text-2xl font-bold text-foreground">San Martín de los Andes</div>
                  <div className="text-lg text-muted-foreground">Patagonia, Argentina</div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full text-sm">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    Perfect for creating
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-primary rounded-full opacity-20 blur-xl"></div>
            <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-accent rounded-full opacity-20 blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}