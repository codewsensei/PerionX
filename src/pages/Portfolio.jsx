import {
  FaWallet,
  FaArrowUp,
  FaArrowDown,
  FaChartLine,
} from "react-icons/fa";

const positions = [
  {
    pair: "BTC-USD",
    side: "Long",
    size: "0.42 BTC",
    entry: "59,800",
    mark: "61,920",
    pnl: "+$892",
    roe: "+18.4%",
    leverage: "10x",
  },
  {
    pair: "ETH-USD",
    side: "Short",
    size: "12 ETH",
    entry: "3,520",
    mark: "3,420",
    pnl: "+$480",
    roe: "+12.2%",
    leverage: "8x",
  },
  {
    pair: "SOL-USD",
    side: "Long",
    size: "320 SOL",
    entry: "152.4",
    mark: "148.2",
    pnl: "-$134",
    roe: "-6.1%",
    leverage: "6x",
  },
];

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold flex items-center gap-2">
              <FaWallet className="text-green-400" />
              Portfolio
            </h1>
            <p className="text-sm text-zinc-400">
              Positions · PnL · Risk Overview
            </p>
          </div>
        </div>

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            ["Account Equity", "$12,480"],
            ["Unrealized PnL", "+$1,238"],
            ["Margin Used", "$4,620"],
            ["Free Collateral", "$7,860"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-4"
            >
              <div className="text-sm text-zinc-400">{label}</div>
              <div className="mt-1 text-xl font-semibold text-white">
                {value}
              </div>
            </div>
          ))}
        </div>

        {/* POSITIONS TABLE */}
        <div className="bg-zinc-900 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-zinc-800 text-zinc-400">
              <tr>
                <th className="text-left px-4 py-3">Market</th>
                <th className="text-left px-4 py-3">Side</th>
                <th className="text-right px-4 py-3">Size</th>
                <th className="text-right px-4 py-3">Entry</th>
                <th className="text-right px-4 py-3">Mark</th>
                <th className="text-right px-4 py-3">PnL</th>
                <th className="text-right px-4 py-3">ROE</th>
                <th className="text-right px-4 py-3">Lev</th>
                <th className="text-right px-4 py-3"></th>
              </tr>
            </thead>

            <tbody>
              {positions.map((p) => (
                <tr
                  key={p.pair}
                  className="border-t border-zinc-800 hover:bg-zinc-800/50"
                >
                  <td className="px-4 py-3 font-medium">
                    {p.pair}
                  </td>

                  <td
                    className={`px-4 py-3 ${
                      p.side === "Long"
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {p.side}
                  </td>

                  <td className="px-4 py-3 text-right">
                    {p.size}
                  </td>

                  <td className="px-4 py-3 text-right">
                    ${p.entry}
                  </td>

                  <td className="px-4 py-3 text-right">
                    ${p.mark}
                  </td>

                  <td
                    className={`px-4 py-3 text-right ${
                      p.pnl.startsWith("+")
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {p.pnl.startsWith("+") ? (
                      <FaArrowUp className="inline mr-1" />
                    ) : (
                      <FaArrowDown className="inline mr-1" />
                    )}
                    {p.pnl}
                  </td>

                  <td
                    className={`px-4 py-3 text-right ${
                      p.roe.startsWith("+")
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {p.roe}
                  </td>

                  <td className="px-4 py-3 text-right text-zinc-300">
                    {p.leverage}
                  </td>

                  <td className="px-4 py-3 text-right">
                    <button className="px-3 py-1 rounded bg-zinc-800 hover:bg-red-500/20 hover:text-red-400">
                      Close
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* FOOT NOTE */}
        <div className="mt-4 text-xs text-zinc-500 flex items-center gap-2">
          <FaChartLine />
          Unrealized PnL updates in real-time based on mark price
        </div>

      </div>
    </div>
  );
}
