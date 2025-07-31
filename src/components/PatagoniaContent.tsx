import { motion } from "framer-motion";
import { Calendar, Moon, Star, Sunrise, Mountain } from "lucide-react";

export function PatagoniaContent() {
  const celestialEvents = [
    {
      date: "Oct 18, 2025",
      event: "Opening Ceremony",
      meaning: "Gather into collective thresholds—our shared emergence begins",
      icon: Sunrise,
      phase: "beginning"
    },
    {
      date: "Oct 21–23, 2025", 
      event: "Orionid Meteor Shower",
      meaning: "Peaks under new moon—ideal for dark‑sky star rituals and night of emergence",
      icon: Star,
      phase: "awakening"
    },
    {
      date: "Oct 29, 2025",
      event: "New Moon",
      meaning: "Quiet cosmic breath—time for inner stillness and initiation", 
      icon: Moon,
      phase: "stillness"
    },
    {
      date: "Nov 5, 2025",
      event: "Beaver Moon Supermoon",
      meaning: "Year's brightest and largest full moon, illuminating the valley in amplified lunar light",
      icon: Moon,
      phase: "illumination"
    },
    {
      date: "Nov 16–17, 2025",
      event: "Leonid Meteor Shower", 
      meaning: "Peaks under dark skies—perfect for closing rites, nocturnal witnessing, release practices",
      icon: Star,
      phase: "release"
    },
    {
      date: "Nov 15, 2025",
      event: "Closing Ceremony",
      meaning: "Conclude collective ritual under echoes of Leonid energy, returning into world renewed",
      icon: Mountain,
      phase: "return"
    }
  ];

  return (
    <div className="relative bg-white">
      {/* Section 1: Land of Refuge */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-stone-grey/10"
          >
            <div className="inline-flex items-center gap-3 mb-8">
              <Mountain className="text-stone-grey" size={24} />
              <span className="text-stone-grey font-medium tracking-wider text-sm uppercase">A Land of Refuge, Then and Now</span>
            </div>
            
            <h2 className="font-serif text-3xl md:text-5xl text-twilight-navy mb-8 leading-tight">
              Long before maps and borders, this valley served as sanctuary
            </h2>
            
            <div className="prose prose-lg max-w-none text-stone-grey leading-relaxed space-y-6">
              <p className="text-xl">
                The <em>Puelches</em>, nomadic people of this land, returned each winter to rest, trade, and regenerate before continuing their journey.
              </p>
              <p className="text-lg font-medium text-lake-teal">
                We arrive into that legacy. As travelers. We come not to shape this place, but to be shaped by it.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Spring Awakening */}
      <section className="py-20 px-6 bg-stone-grey/5">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-stone-grey/10"
          >
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 mb-8">
                <Sunrise className="text-warm-ochre" size={24} />
                <span className="text-warm-ochre font-medium tracking-wider text-sm uppercase">Spring Awakening</span>
              </div>
              
              <h2 className="font-serif text-3xl md:text-5xl text-twilight-navy mb-8">
                A Liminal Season
              </h2>
              
              <div className="text-lg text-stone-grey leading-relaxed max-w-3xl mx-auto space-y-6">
                <p>
                  Our time together—<strong>mid‑October to mid‑November 2025</strong>—coincides with Patagonia's spring: snowmelt rivers swell, buds unfurl, birds return.
                </p>
                
                <div className="bg-twilight-navy/5 backdrop-blur-sm rounded-2xl p-8 mt-12">
                  <p className="font-serif text-xl text-twilight-navy mb-4">Above us, celestial choreography unfolds:</p>
                  <div className="space-y-3 text-stone-grey">
                    <p>• A Hunter's Supermoon</p>
                    <p>• Orionid and Leonid meteor showers</p>
                    <p>• culminating in the Beaver Supermoon, the brightest of 2025</p>
                  </div>
                </div>
                
                <p className="text-xl font-medium text-lake-teal italic mt-8">
                  This season is a portal of emergence—mirroring new ideas, new selves, new collective forms.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 3: Why This Land */}
      <section className="py-18 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-stone-grey/10"
          >
            <h2 className="font-serif text-3xl md:text-5xl text-twilight-navy mb-10">
              Why This Land, This Body, This Moment
            </h2>
            
            <div className="prose prose-lg max-w-none text-stone-grey leading-relaxed space-y-8">
              <p className="text-xl font-medium">
                Some shifts only happen <em>in place</em>, <em>in the body</em>.
              </p>
              
              <p className="text-lg">
                Darwin needed to stand in the Galápagos to feel the hum of evolution.
              </p>
              
              <div className="bg-lake-teal/5 backdrop-blur-sm rounded-2xl p-8 my-12">
                <p className="text-lg leading-relaxed">
                  The Andes pulse with geological memory—volcanic rock, glacial lakes, wind‑carved peaks. 
                  Altitude and awe sharpen focus; vastness softens mental chatter.
                </p>
              </div>
              
              <p className="text-xl font-medium text-lake-teal">
                Here your somatic field opens, your perception stretches, and time feels both expansive and immediate.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 4: The Residency as Portal */}
      <section className="py-18 px-6 bg-stone-grey/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-stone-grey/10"
          >
            <div className="inline-flex items-center gap-3 mb-8">
              <Star className="text-lake-teal" size={24} />
              <span className="text-lake-teal font-medium tracking-wider text-sm uppercase">The Residency as Portal</span>
            </div>
            
            <h2 className="font-serif text-3xl md:text-5xl text-twilight-navy mb-12">
              A Pop‑Up City of Dreamers
            </h2>
            
            <div className="prose prose-lg max-w-none text-stone-grey leading-relaxed space-y-8">
              <p className="text-xl">
                We assemble as builders and visionaries, resting in a land that has always welcomed travelers at the threshold of the known world.
              </p>
              
              <p className="text-lg">
                For five weeks, we join the valley's ongoing story—an experiment in emergence, co‑creation, and quantum leaps.
              </p>
              
              <div className="bg-warm-ochre/10 rounded-2xl p-8 my-12">
                <p className="text-lg font-medium text-twilight-navy">
                  Under meteors and supermoons, ideas move through us differently.
                </p>
              </div>
              
              <p className="text-xl font-bold text-lake-teal">
                We leave changed—because we dared to step through.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Celestial Calendar */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 mb-8">
              <Calendar className="text-warm-ochre" size={24} />
              <span className="text-warm-ochre font-medium tracking-wider text-sm uppercase">Celestial Moments</span>
            </div>
            
            <h2 className="font-serif text-3xl md:text-5xl text-twilight-navy mb-4">
              Key Dates & Sacred Rhythms
            </h2>
            <p className="text-lg text-stone-grey">Patagonia, 2025</p>
          </motion.div>

          <div className="grid gap-6 md:gap-8">
            {celestialEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-stone-grey/20 hover:border-lake-teal/40 transition-all duration-300 shadow-lg"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                  <div className="flex items-center gap-4 md:w-1/4">
                    <event.icon className="text-lake-teal flex-shrink-0" size={24} />
                    <div className="font-mono text-sm font-medium text-stone-grey-dark bg-stone-grey/10 px-3 py-1 rounded-full">
                      {event.date}
                    </div>
                  </div>
                  
                  <div className="md:w-1/3">
                    <h3 className="font-serif text-xl font-semibold text-twilight-navy mb-1">
                      {event.event}
                    </h3>
                  </div>
                  
                  <div className="md:w-2/5">
                    <p className="text-stone-grey leading-relaxed">
                      {event.meaning}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 bg-stone-grey/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-stone-grey/10"
          >
            <h2 className="font-serif text-4xl md:text-6xl text-twilight-navy mb-8 leading-tight">
              Enter the Unknown.<br />
              Be Part of the Legend.
            </h2>
            
            <div className="prose prose-lg max-w-none text-stone-grey leading-relaxed mb-12">
              <p className="text-xl">
                This isn't just a residency.
              </p>
              <p className="text-xl font-medium text-lake-teal">
                It's a living portal—into new worlds, new selves, new futures that only exist because we gather here, now.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.a
                href="/form"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block px-12 py-4 bg-lake-teal text-white font-semibold rounded-full hover:bg-lake-teal/90 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Step Through the Portal
              </motion.a>
              
              <motion.a
                href="/founding-partners"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block px-12 py-4 border-2 border-warm-ochre text-warm-ochre font-semibold rounded-full hover:bg-warm-ochre hover:text-white transition-all duration-300"
              >
                Partner With Us
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}