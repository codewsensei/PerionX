import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

const chartData = [
  { time: "10:00", price: 61200 },
  { time: "10:05", price: 61420 },
  { time: "10:10", price: 61100 },
  { time: "10:15", price: 61650 },
  { time: "10:20", price: 61900 },
  { time: "10:25", price: 61780 },
];

const markets = [
  { pair: "BTC-USD", price: "61,920", change: "+2.1%" },
  { pair: "ETH-USD", price: "3,420", change: "+1.4%" },
  { pair: "SOL-USD", price: "148.2", change: "-0.8%" },
];

export default function Trade() {
  const [side, setSide] = useState("long");

  return (
    <div className="min-h-screen bg-black text-white px-6 py-6">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6">

        {/* LEFT – MARKETS */}
        <div className="col-span-12 lg:col-span-2 bg-zinc-900 rounded-xl p-4">
          <h3 className="text-sm font-semibold mb-4 text-zinc-300">Markets</h3>
          <div className="space-y-3">
            {markets.map((m) => (
              <div
                key={m.pair}
                className="flex justify-between text-sm hover:bg-zinc-800 p-2 rounded cursor-pointer"
              >
                <span>{m.pair}</span>
                <span
                  className={
                    m.change.startsWith("+")
                      ? "text-green-400"
                      : "text-red-400"
                  }
                >
                  {m.price}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CENTER – CHART */}
        <div className="col-span-12 lg:col-span-7 bg-zinc-900 rounded-xl p-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-lg font-semibold">BTC-USD Perpetual</h2>
              <p className="text-sm text-zinc-400">Index Price · Funding · OI</p>
            </div>
            <div className="text-green-400 font-semibold text-lg">
              $61,920
            </div>
          </div>

          <div className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <XAxis dataKey="time" stroke="#555" />
                <YAxis stroke="#555" domain={["dataMin - 200", "dataMax + 200"]} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke="#22c55e"
                  fill="#22c55e33"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RIGHT – ORDER PANEL */}
        <div className="col-span-12 lg:col-span-3 bg-zinc-900 rounded-xl p-4">
          <h3 className="text-sm font-semibold mb-4 text-zinc-300">
            Place Order
          </h3>

          {/* LONG / SHORT */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <button
              onClick={() => setSide("long")}
              className={`py-2 rounded text-sm font-semibold ${
                side === "long"
                  ? "bg-green-500/20 text-green-400"
                  : "bg-zinc-800 text-zinc-400"
              }`}
            >
              <FaArrowUp className="inline mr-1" /> Long
            </button>
            <button
              onClick={() => setSide("short")}
              className={`py-2 rounded text-sm font-semibold ${
                side === "short"
                  ? "bg-red-500/20 text-red-400"
                  : "bg-zinc-800 text-zinc-400"
              }`}
            >
              <FaArrowDown className="inline mr-1" /> Short
            </button>
          </div>

          {/* FORM */}
          <div className="space-y-3">
            <input
              placeholder="Order Price"
              className="w-full bg-black border border-zinc-700 rounded px-3 py-2 text-sm"
            />
            <input
              placeholder="Size (USD)"
              className="w-full bg-black border border-zinc-700 rounded px-3 py-2 text-sm"
            />
            <input
              placeholder="Leverage (e.g. 10x)"
              className="w-full bg-black border border-zinc-700 rounded px-3 py-2 text-sm"
            />

            <button
              className={`w-full py-2 rounded font-semibold ${
                side === "long"
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-red-500 hover:bg-red-600"
              }`}
            >
              {side === "long" ? "Open Long" : "Open Short"}
            </button>
          </div>

          {/* INFO */}
          <div className="mt-4 text-xs text-zinc-400 space-y-1">
            <div className="flex justify-between">
              <span>Margin Used</span>
              <span>$120.4</span>
            </div>
            <div className="flex justify-between">
              <span>Liquidation Price</span>
              <span className="text-red-400">$55,800</span>
            </div>
            <div className="flex justify-between">
              <span>Funding Rate</span>
              <span className="text-green-400">0.012%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
