import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import vibecoinImage from "@/assets/vibecoin.png";
import { TrendingUp, TrendingDown, ExternalLink, ArrowUpRight, BarChart3, DollarSign, Droplets, Activity } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const POOL_ADDRESS = "0xb5372a56c5a5002e711991eef3b917c9a99cc110";
const TOKEN_ADDRESS = "0x90ef83cd9c1a3ce7fd52a85db66ecc8218d469b8";

interface VibecoinData {
  name: string;
  price_usd: string;
  fdv_usd: string;
  market_cap_usd: string | null;
  volume_24h: string;
  volume_6h: string;
  volume_1h: string;
  reserve_usd: string;
  price_change_5m: string;
  price_change_1h: string;
  price_change_6h: string;
  price_change_24h: string;
  buys_24h: number;
  sells_24h: number;
}

const fetchVibecoinData = async (): Promise<VibecoinData> => {
  const { data, error } = await supabase.functions.invoke("vibecoin-data");
  if (error) throw error;
  return data;
};

const formatPrice = (price: string | null | undefined) => {
  if (!price) return "$0.00";
  const num = parseFloat(price);
  if (num < 0.0001) return `$${num.toFixed(8)}`;
  if (num < 1) return `$${num.toFixed(6)}`;
  return `$${num.toFixed(2)}`;
};

const formatLargeNumber = (val: string | null | undefined) => {
  if (!val) return "$0";
  const num = parseFloat(val);
  if (num >= 1_000_000) return `$${(num / 1_000_000).toFixed(2)}M`;
  if (num >= 1_000) return `$${(num / 1_000).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
};

const formatPercent = (val: string | null | undefined) => {
  if (!val) return "0.00%";
  const num = parseFloat(val);
  return `${num >= 0 ? "+" : ""}${num.toFixed(2)}%`;
};

const PriceChangeChip = ({ label, value }: { label: string; value: string | null | undefined }) => {
  const num = parseFloat(value || "0");
  const isPositive = num >= 0;
  return (
    <div className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg bg-card/60 border border-border/50">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className={`text-sm font-semibold ${isPositive ? "text-green-400" : "text-red-400"}`}>
        {formatPercent(value)}
      </span>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, sub }: { icon: React.ElementType; label: string; value: string; sub?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="p-5 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all"
  >
    <div className="flex items-center gap-2 mb-2 text-muted-foreground">
      <Icon className="w-4 h-4" />
      <span className="text-xs uppercase tracking-wider">{label}</span>
    </div>
    <p className="text-xl font-bold text-foreground">{value}</p>
    {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
  </motion.div>
);

const Coin = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["vibecoin-data"],
    queryFn: fetchVibecoinData,
    refetchInterval: 30_000,
    staleTime: 15_000,
  });

  const price24hChange = parseFloat(data?.price_change_24h || "0");
  const isUp = price24hChange >= 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="pt-16 pb-8 px-4"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.img
            src={vibecoinImage}
            alt="Vibecoin"
            className="w-20 h-20 md:w-28 md:h-28 mx-auto mb-6 drop-shadow-2xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          />

          {isLoading ? (
            <div className="space-y-3">
              <div className="h-12 w-64 mx-auto rounded-lg bg-muted/30 animate-pulse" />
              <div className="h-6 w-40 mx-auto rounded bg-muted/30 animate-pulse" />
            </div>
          ) : error ? (
            <p className="text-destructive">Failed to load price data</p>
          ) : (
            <>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-2">
                {formatPrice(data?.price_usd)}
              </h1>
              <div className={`inline-flex items-center gap-1 text-lg font-semibold ${isUp ? "text-green-400" : "text-red-400"}`}>
                {isUp ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                {formatPercent(data?.price_change_24h)} <span className="text-muted-foreground text-sm font-normal">(24h)</span>
              </div>
              <p className="text-muted-foreground mt-1 text-sm">
                VIBE/WETH · Uniswap V3 · Base
              </p>

              {/* Price change chips */}
              <div className="flex justify-center gap-2 mt-4 flex-wrap">
                <PriceChangeChip label="5m" value={data?.price_change_5m} />
                <PriceChangeChip label="1h" value={data?.price_change_1h} />
                <PriceChangeChip label="6h" value={data?.price_change_6h} />
                <PriceChangeChip label="24h" value={data?.price_change_24h} />
              </div>
            </>
          )}

          {/* Quick links */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Button asChild variant="default" size="sm">
              <a href={`https://app.uniswap.org/swap?outputCurrency=${TOKEN_ADDRESS}&chain=base`} target="_blank" rel="noopener noreferrer">
                Trade on Uniswap <ArrowUpRight className="w-3 h-3" />
              </a>
            </Button>
            <Button asChild variant="outline" size="sm">
              <a href={`https://www.geckoterminal.com/base/pools/${POOL_ADDRESS}`} target="_blank" rel="noopener noreferrer">
                GeckoTerminal <ExternalLink className="w-3 h-3" />
              </a>
            </Button>
            <Button asChild variant="outline" size="sm">
              <a href={`https://basescan.org/token/${TOKEN_ADDRESS}`} target="_blank" rel="noopener noreferrer">
                Basescan <ExternalLink className="w-3 h-3" />
              </a>
            </Button>
          </div>
        </div>
      </motion.section>

      {/* Chart */}
      <section className="max-w-5xl mx-auto px-4 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-xl overflow-hidden border border-border/50 bg-card/30"
        >
          <iframe
            src={`https://www.geckoterminal.com/base/pools/${POOL_ADDRESS}?embed=1&info=0&swaps=0&grayscale=0&light_chart=0`}
            title="Vibecoin Price Chart"
            className="w-full h-[420px] md:h-[520px]"
            frameBorder="0"
            allow="clipboard-write"
            allowFullScreen
          />
        </motion.div>
      </section>

      {/* Stats Grid */}
      {data && (
        <section className="max-w-4xl mx-auto px-4 pb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatCard
              icon={DollarSign}
              label="Market Cap"
              value={formatLargeNumber(data.market_cap_usd || data.fdv_usd)}
              sub="Fully Diluted"
            />
            <StatCard
              icon={BarChart3}
              label="24h Volume"
              value={formatLargeNumber(data.volume_24h)}
            />
            <StatCard
              icon={Droplets}
              label="Liquidity"
              value={formatLargeNumber(data.reserve_usd)}
            />
            <StatCard
              icon={Activity}
              label="24h Txns"
              value={`${(data.buys_24h || 0) + (data.sells_24h || 0)}`}
              sub={`${data.buys_24h || 0} buys · ${data.sells_24h || 0} sells`}
            />
          </div>
        </section>
      )}

      {/* Whitepaper Accordion */}
      <section className="max-w-4xl mx-auto px-4 pb-20">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="whitepaper" className="border-border/50">
            <AccordionTrigger className="text-xl font-bold text-foreground hover:no-underline">
              <div className="flex items-center gap-3">
                <img src={vibecoinImage} alt="" className="w-6 h-6" />
                About Vibecoin — Whitepaper
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-8 pt-4">
                <WhitepaperSection title="1. Introduction">
                  <p>Vibecoin is a currency for creativity, collaboration, and play.</p>
                  <p>It powers the <span className="font-semibold text-primary">Vibe Layer</span> – a decentralized network where anyone can create, remix, and verify digital experiences. Imagine if <span className="font-semibold">Fortnite</span> or <span className="font-semibold">Mario</span> weren't just games owned by corporations, but <span className="italic">living worlds</span> collectively shaped and governed by their players.</p>
                  <p>Vibecoin is how that becomes possible.</p>
                </WhitepaperSection>

                <WhitepaperSection title="2. The Core Idea: Investing in Vibes">
                  <p>In traditional games, companies own the currency, assets, and rules. Vibecoin flips that dynamic: it's <span className="font-semibold text-primary">a currency that belongs to the network itself</span> – a proof-of-vibe system where creativity and collaboration become the source of value.</p>
                  <p>Every "vibe" – a game, a creation, a community event, a digital world – runs through the Vibe Layer, a protocol that ensures:</p>
                  <ul className="list-disc ml-6 space-y-1">
                    <li><span className="font-semibold">Fair mechanics:</span> Game logic is verifiable and consistent.</li>
                    <li><span className="font-semibold">Open remixability:</span> Anyone can fork, mod, or extend existing vibes.</li>
                    <li><span className="font-semibold">Shared ownership:</span> Stakeholders who hold Vibecoin influence the mechanics that govern the world.</li>
                  </ul>
                </WhitepaperSection>

                <WhitepaperSection title="3. The Vibe Layer">
                  <p>Think of the Vibe Layer as the physics engine of the Vibeverse. It provides standards for:</p>
                  <ul className="list-disc ml-6 space-y-1">
                    <li><span className="font-semibold">Creation:</span> Builders can design interactive experiences using shared rules and components.</li>
                    <li><span className="font-semibold">Verification:</span> Smart contracts guarantee that vibes follow agreed mechanics.</li>
                    <li><span className="font-semibold">Economy:</span> Vibecoin fuels participation, rewarding builders, players, and curators for good vibes.</li>
                  </ul>
                  <p>This verifiability layer turns ephemeral creativity into something trustworthy and composable across games, communities, and real-world events.</p>
                </WhitepaperSection>

                <WhitepaperSection title="4. Governance">
                  <p>Holders of Vibecoin become <span className="font-semibold text-primary">Vibe Governors</span> – stewards of the network's direction. They can:</p>
                  <ul className="list-disc ml-6 space-y-1">
                    <li>Propose or vote on new mechanics.</li>
                    <li>Curate which worlds and experiences join the verified Vibe Layer.</li>
                    <li>Manage shared resources, such as creative grants or world-building funds.</li>
                  </ul>
                  <p>Governance ensures Vibecoin remains open, decentralized, and community-driven.</p>
                </WhitepaperSection>

                <WhitepaperSection title="5. Token Utility">
                  <p>Vibecoin is not just a token – it's the fuel of a new creative economy:</p>
                  <ul className="list-disc ml-6 space-y-1">
                    <li><span className="font-semibold">Access:</span> Join or host Vibe-powered experiences.</li>
                    <li><span className="font-semibold">Incentives:</span> Earn rewards for verified participation, contribution, and vibe alignment.</li>
                    <li><span className="font-semibold">Verification:</span> Stake Vibecoin to certify games, apps, or communities as authentic members of the Vibe Layer.</li>
                  </ul>
                </WhitepaperSection>

                <WhitepaperSection title="6. Long-Term Vision">
                  <p>Where Bitcoin represented <span className="font-semibold">value</span>, and Ethereum represented <span className="font-semibold">logic</span>, Vibecoin represents <span className="font-semibold text-primary">vibes</span> – a shared cultural layer for the internet.</p>
                  <p>It's a step toward a reality where worlds, games, and communities are built by the people who inhabit them, not by the corporations who sell to them.</p>
                  <p>Owning Vibecoin is investing in that collective imagination.</p>
                </WhitepaperSection>

                <WhitepaperSection title="7. Closing Thought">
                  <blockquote className="border-l-4 border-primary pl-4 py-1 italic text-foreground/80">
                    "In the future, every world will be co-created, and every vibe will be verified."
                  </blockquote>
                  <p>Vibecoin isn't about speculation – it's about participation. It's the open currency of the playful internet.</p>
                </WhitepaperSection>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  );
};

const WhitepaperSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="space-y-3">
    <h3 className="text-lg font-bold text-primary">{title}</h3>
    <div className="space-y-2 text-foreground/90 leading-relaxed">{children}</div>
  </div>
);

export default Coin;
