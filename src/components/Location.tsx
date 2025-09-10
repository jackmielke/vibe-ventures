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
                <span className="font-semibold text-primary">San Martín de los Andes</span> is a charming mountain town in Patagonia, Argentina, known for its stunning natural beauty, outdoor activities, and relaxed atmosphere.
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
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47449.516128567896!2d-71.35776092167968!3d-40.15775399999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9615906b8a30a74f%3A0x8b6b9d4bb2e8b8f8!2sSan%20Mart%C3%ADn%20de%20los%20Andes%2C%20Neuqu%C3%A9n%2C%20Argentina!5e0!3m2!1sen!2sus!4v1694000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-2xl"
            ></iframe>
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