import { motion } from "framer-motion";
import { FaBolt, FaShieldAlt, FaChartLine } from "react-icons/fa";
import { Button as ChakraButton, Badge } from "@chakra-ui/react";
import { Button } from "../components/ui/button";
import SkiperCard from "../layout/SkiperCard";

const stats = [
  { label: "24h Volume", value: "$1.24B" },
  { label: "Open Interest", value: "$620M" },
  { label: "Traders", value: "128K+" },
];

const features = [
  {
    icon: <FaBolt className="text-green-400" />,
    title: "Ultra Fast Execution",
    desc: "Low latency order matching with instant trade confirmation.",
  },
  {
    icon: <FaShieldAlt className="text-green-400" />,
    title: "Non-Custodial",
    desc: "Funds never leave your wallet. You stay in control.",
  },
  {
    icon: <FaChartLine className="text-green-400" />,
    title: "Advanced Perps",
    desc: "Deep liquidity perpetual futures built for pros.",
  },
];

export default function Landing() {
  return (
    <div className="overflow-hidden bg-black">
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl px-6"
        >
          <Badge colorScheme="purple" mb="4">
            PerionX
          </Badge>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
            Trade Perpetuals <br />
            <span className="text-green-400">Like a Pro</span>
          </h1>

          <p className="mt-6 text-lg text-zinc-400">
            A next-gen decentralized perpetual exchange built for speed,
            liquidity, and precision.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            {/* shadcn */}
            <Button className="px-8 py-6 text-base">
              Start Trading
            </Button>

            {/* chakra */}
            <ChakraButton
              variant="outline"
              borderColor="zinc.600"
              color="white"
              size="lg"
            >
              View Docs
            </ChakraButton>
          </div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="border-y border-zinc-800 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
          {stats.map((s) => (
            <SkiperCard
              key={s.label}
              className="p-8 text-center"
            >
              <div className="text-3xl font-bold text-white">
                {s.value}
              </div>
              <div className="mt-1 text-sm text-zinc-500">
                {s.label}
              </div>
            </SkiperCard>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white text-center">
            Built for <span className="text-green-400">Perp Traders</span>
          </h2>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8"
              >
                <div className="text-2xl">{f.icon}</div>
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
