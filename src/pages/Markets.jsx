import { FaFire, FaArrowUp, FaArrowDown } from "react-icons/fa";

const markets = [
  {
    pair: "BTC-USD",
    price: "61,920",
    change: "+2.14%",
    volume: "$4.2B",
    oi: "$1.1B",
    funding: "0.012%",
  },
  {
    pair: "ETH-USD",
    price: "3,420",
    change: "+1.42%",
    volume: "$2.1B",
    oi: "$620M",
    funding: "0.009%",
  },
  {
    pair: "SOL-USD",
    price: "148.2",
    change: "-0.82%",
    volume: "$980M",
    oi: "$210M",
    funding: "-0.004%",
  },
];

export default function Markets() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold">Markets</h1>
            <p className="text-sm text-zinc-400">
              Perpetual Futures · Live Metrics
            </p>
          </div>

          <div className="flex gap-3 text-sm">
            <button className="px-3 py-1 rounded bg-zinc-800 hover:bg-zinc-700">
              All
            </button>
            <button className="px-3 py-1 rounded bg-zinc-800 hover:bg-zinc-700">
              Crypto
            </button>
            <button className="px-3 py-1 rounded bg-zinc-800 hover:bg-zinc-700">
              Top Volume
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-zinc-900 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-zinc-800 text-zinc-400">
              <tr>
                <th className="text-left px-4 py-3">Market</th>
                <th className="text-right px-4 py-3">Price</th>
                <th className="text-right px-4 py-3">24h Change</th>
                <th className="text-right px-4 py-3">24h Volume</th>
                <th className="text-right px-4 py-3">Open Interest</th>
                <th className="text-right px-4 py-3">Funding</th>
                <th className="text-right px-4 py-3"></th>
              </tr>
            </thead>

            <tbody>
              {markets.map((m) => (
                <tr
                  key={m.pair}
                  className="border-t border-zinc-800 hover:bg-zinc-800/50"
                >
                  <td className="px-4 py-3 font-medium flex items-center gap-2">
                    <FaFire className="text-orange-400 text-xs" />
                    {m.pair}
                  </td>

                  <td className="px-4 py-3 text-right">
                    ${m.price}
                  </td>

                  <td
                    className={`px-4 py-3 text-right ${
                      m.change.startsWith("+")
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {m.change.startsWith("+") ? (
                      <FaArrowUp className="inline mr-1" />
                    ) : (
                      <FaArrowDown className="inline mr-1" />
                    )}
                    {m.change}
                  </td>

                  <td className="px-4 py-3 text-right text-zinc-300">
                    {m.volume}
                  </td>

                  <td className="px-4 py-3 text-right text-zinc-300">
                    {m.oi}
                  </td>

                  <td
                    className={`px-4 py-3 text-right ${
                      m.funding.startsWith("-")
                        ? "text-red-400"
                        : "text-green-400"
                    }`}
                  >
                    {m.funding}
                  </td>

                  <td className="px-4 py-3 text-right">
                    <button className="px-3 py-1 rounded bg-zinc-800 hover:bg-green-500/20 hover:text-green-400">
                      Trade
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
