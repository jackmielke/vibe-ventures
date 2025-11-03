import { motion } from "framer-motion";
import vibecoinImage from "@/assets/vibecoin.png";

const Coin = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background/95 to-primary/5">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-20 pb-12 text-center px-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-block mb-6"
        >
          <img 
            src={vibecoinImage} 
            alt="Vibecoin" 
            className="w-32 h-32 md:w-40 md:h-40 animate-pulse drop-shadow-2xl"
          />
        </motion.div>
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
          Vibecoin Whitepaper
        </h1>
        <p className="text-xl text-muted-foreground">Draft 0.1</p>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 pb-20">
        {/* Section 1 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-all duration-300"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">1. Introduction</h2>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            Vibecoin is a currency for creativity, collaboration, and play.
          </p>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            It powers the <span className="font-semibold text-primary">Vibe Layer</span> – a decentralized network where anyone can create, remix, and verify digital experiences. Imagine if <span className="font-semibold">Fortnite</span> or <span className="font-semibold">Mario</span> weren't just games owned by corporations, but <span className="italic">living worlds</span> collectively shaped and governed by their players.
          </p>
          <p className="text-lg leading-relaxed text-foreground/90">
            Vibecoin is how that becomes possible.
          </p>
        </motion.section>

        {/* Section 2 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-accent/10 hover:border-accent/30 transition-all duration-300"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-accent">2. The Core Idea: Investing in Vibes</h2>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            In traditional games, companies own the currency, assets, and rules. Vibecoin flips that dynamic: it's <span className="font-semibold text-accent">a currency that belongs to the network itself</span> – a proof-of-vibe system where creativity and collaboration become the source of value.
          </p>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            Every "vibe" – a game, a creation, a community event, a digital world – runs through the <span className="font-semibold text-primary">Vibe Layer</span>, a protocol that ensures:
          </p>
          <ul className="space-y-3 ml-6">
            <li className="text-lg leading-relaxed text-foreground/90">
              <span className="font-semibold text-primary">• Fair mechanics:</span> Game logic is verifiable and consistent.
            </li>
            <li className="text-lg leading-relaxed text-foreground/90">
              <span className="font-semibold text-primary">• Open remixability:</span> Anyone can fork, mod, or extend existing vibes.
            </li>
            <li className="text-lg leading-relaxed text-foreground/90">
              <span className="font-semibold text-primary">• Shared ownership:</span> Stakeholders who hold Vibecoin influence the mechanics that govern the world.
            </li>
          </ul>
        </motion.section>

        {/* Section 3 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-all duration-300"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">3. The Vibe Layer</h2>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            Think of the Vibe Layer as the physics engine of the Vibeverse.
          </p>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            It provides standards for:
          </p>
          <ul className="space-y-3 ml-6 mb-4">
            <li className="text-lg leading-relaxed text-foreground/90">
              <span className="font-semibold text-accent">• Creation:</span> Builders can design interactive experiences using shared rules and components.
            </li>
            <li className="text-lg leading-relaxed text-foreground/90">
              <span className="font-semibold text-accent">• Verification:</span> Smart contracts guarantee that vibes follow agreed mechanics (like Mario's jump height or Fortnite's scoring logic).
            </li>
            <li className="text-lg leading-relaxed text-foreground/90">
              <span className="font-semibold text-accent">• Economy:</span> Vibecoin fuels participation, rewarding builders, players, and curators for good vibes.
            </li>
          </ul>
          <p className="text-lg leading-relaxed text-foreground/90">
            This verifiability layer turns ephemeral creativity into something trustworthy and composable across games, communities, and real-world events.
          </p>
        </motion.section>

        {/* Section 4 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-accent/10 hover:border-accent/30 transition-all duration-300"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-accent">4. Governance</h2>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            Holders of Vibecoin become <span className="font-semibold text-primary">Vibe Governors</span> – stewards of the network's direction.
          </p>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            They can:
          </p>
          <ul className="space-y-3 ml-6 mb-4">
            <li className="text-lg leading-relaxed text-foreground/90">
              • Propose or vote on new mechanics.
            </li>
            <li className="text-lg leading-relaxed text-foreground/90">
              • Curate which worlds and experiences join the verified Vibe Layer.
            </li>
            <li className="text-lg leading-relaxed text-foreground/90">
              • Manage shared resources, such as creative grants or world-building funds.
            </li>
          </ul>
          <p className="text-lg leading-relaxed text-foreground/90">
            Governance ensures Vibecoin remains open, decentralized, and community-driven.
          </p>
        </motion.section>

        {/* Section 5 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-all duration-300"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">5. Token Utility</h2>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            Vibecoin is not just a token – it's the fuel of a new creative economy:
          </p>
          <ul className="space-y-3 ml-6">
            <li className="text-lg leading-relaxed text-foreground/90">
              <span className="font-semibold text-accent">• Access:</span> Join or host Vibe-powered experiences.
            </li>
            <li className="text-lg leading-relaxed text-foreground/90">
              <span className="font-semibold text-accent">• Incentives:</span> Earn rewards for verified participation, contribution, and vibe alignment.
            </li>
            <li className="text-lg leading-relaxed text-foreground/90">
              <span className="font-semibold text-accent">• Verification:</span> Stake Vibecoin to certify games, apps, or communities as authentic members of the Vibe Layer.
            </li>
          </ul>
        </motion.section>

        {/* Section 6 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-accent/10 hover:border-accent/30 transition-all duration-300"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-accent">6. Long-Term Vision</h2>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            Where Bitcoin represented <span className="font-semibold">value</span>, and Ethereum represented <span className="font-semibold">logic</span>, Vibecoin represents <span className="font-semibold text-primary">vibes</span> – a shared cultural layer for the internet.
          </p>
          <p className="text-lg leading-relaxed text-foreground/90 mb-4">
            It's a step toward a reality where worlds, games, and communities are built by the people who inhabit them, not by the corporations who sell to them.
          </p>
          <p className="text-lg leading-relaxed text-foreground/90">
            Owning Vibecoin is investing in that collective imagination.
          </p>
        </motion.section>

        {/* Section 7 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 p-8 rounded-2xl bg-gradient-to-br from-primary/20 via-accent/20 to-primary/20 backdrop-blur-sm border border-primary/30 shadow-lg shadow-primary/20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">7. Closing Thought</h2>
          <blockquote className="border-l-4 border-accent pl-6 py-2 mb-4">
            <p className="text-xl md:text-2xl leading-relaxed italic text-foreground/90">
              "In the future, every world will be co-created, and every vibe will be verified."
            </p>
          </blockquote>
          <p className="text-lg leading-relaxed text-foreground/90">
            Vibecoin isn't about speculation – it's about participation. It's the open currency of the playful internet.
          </p>
        </motion.section>

        {/* Footer symbol */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center py-12"
        >
          <img 
            src={vibecoinImage} 
            alt="Vibecoin" 
            className="w-24 h-24 mx-auto drop-shadow-2xl"
          />
        </motion.div>
      </main>
    </div>
  );
};

export default Coin;
