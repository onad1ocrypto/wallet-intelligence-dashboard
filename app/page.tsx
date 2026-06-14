"use client";

import { useState } from "react";

export default function Home() {
  const [wallet, setWallet] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function analyzeWallet() {
    setLoading(true);
    setResult(null);

    const res = await fetch("/api/wallet", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ wallet }),
    });

    const data = await res.json();
    setResult(data);
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-purple-950 to-cyan-950 text-white relative overflow-hidden flex flex-col items-center px-4 py-10">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "url('https://cryptologos.cc/logos/solana-sol-logo.png')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center 120px",
          backgroundSize: "620px",
        }}
      />

      <div className="relative z-10 w-full flex flex-col items-center">
        <h1 className="text-6xl font-bold mb-2 text-center">
          ⚡ Solana Wallet Intelligence
        </h1>

        <p className="text-gray-300 mb-8 text-center">
          Analyze Solana wallets with AI-powered insights
        </p>

        <input
          type="text"
          value={wallet}
          onChange={(e) => setWallet(e.target.value)}
          placeholder="Paste Solana Wallet Address"
          className="w-full max-w-5xl p-4 rounded-lg border border-cyan-500/40 bg-black/50 text-white mb-4 backdrop-blur"
        />

        <button
          onClick={analyzeWallet}
          className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-lg font-bold text-lg"
        >
          {loading ? "Analyzing..." : "Analyze Wallet"}
        </button>

        {result && (
          <div className="mt-8 bg-gray-900/90 backdrop-blur border border-cyan-500/30 rounded-xl p-8 w-full max-w-5xl shadow-2xl">
            <h2 className="text-3xl font-bold mb-3">Wallet Result</h2>

            <div className="mb-6">
              <div
                className={`inline-block px-5 py-3 rounded-xl font-bold text-lg ${
                  result.riskScore >= 80
                    ? "bg-green-500/20 text-green-400 border border-green-500/30"
                    : result.riskScore >= 50
                    ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                    : "bg-red-500/20 text-red-400 border border-red-500/30"
                }`}
              >
                {result.riskScore >= 80
                  ? "🟢 HEALTHY WALLET"
                  : result.riskScore >= 50
                  ? "🟡 MODERATE RISK"
                  : "🔴 HIGH RISK"}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-black/40 p-4 rounded-lg border border-yellow-500/40">
                <p className="text-gray-400 text-sm">Risk Score</p>
                <p className="text-3xl font-bold text-yellow-400">
                  {result.riskScore}/100
                </p>
              </div>

              <div className="bg-black/40 p-4 rounded-lg border border-green-500/40">
                <p className="text-gray-400 text-sm">Assets</p>
                <p className="text-3xl font-bold text-green-400">
                  {result.assetCount}
                </p>
              </div>

              <div className="bg-black/40 p-4 rounded-lg border border-blue-500/40">
                <p className="text-gray-400 text-sm">Transactions</p>
                <p className="text-3xl font-bold text-blue-400">
                  {result.transactionCount}
                </p>
              </div>

              <div className="bg-black/40 p-4 rounded-lg border border-purple-500/40">
                <p className="text-gray-400 text-sm">Wallet Type</p>
                <p className="text-lg font-bold text-purple-300">
                  {result.walletType}
                </p>
              </div>
            </div>

            <div className="w-full bg-gray-700 rounded-full h-5 mb-6">
              <div
                className={`h-5 rounded-full ${
                  result.riskScore >= 80
                    ? "bg-green-400"
                    : result.riskScore >= 50
                    ? "bg-yellow-400"
                    : "bg-red-400"
                }`}
                style={{ width: `${result.riskScore}%` }}
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-black/40 rounded-lg p-5 border border-gray-700">
                <h3 className="text-2xl font-bold mb-3">Wallet Archetype</h3>
                <p className="text-xl font-bold mb-2">{result.archetype}</p>
                <p>Confidence: {result.confidence}%</p>
                <div className="mt-3">
                  {result.traits?.map((trait: string, index: number) => (
                    <p key={index}>• {trait}</p>
                  ))}
                </div>
              </div>

              <div className="bg-black/40 rounded-lg p-5 border border-gray-700">
                <h3 className="text-2xl font-bold mb-3">Copy Trade Rating</h3>
                <p className="text-xl font-bold mb-2">
                  {result.copyTradeRating}
                </p>
                <p>{result.copyTradeReason}</p>
              </div>

              <div className="bg-black/40 rounded-lg p-5 border border-gray-700">
                <h3 className="text-2xl font-bold mb-3">Portfolio Risk</h3>

                <p className="mb-2">
                  Meme / NFT Exposure:{" "}
                  {result.assetCount > 10 ? "High" : "Medium"}
                </p>

                <p className="mb-2">
                  Activity Risk:{" "}
                  {result.transactionCount > 15 ? "High" : "Medium"}
                </p>

                <p
                  className={`font-bold ${
                    result.riskScore >= 80
                      ? "text-green-400"
                      : result.riskScore >= 50
                      ? "text-yellow-400"
                      : "text-red-400"
                  }`}
                >
                  Overall Risk:
                  {result.riskScore >= 80
                    ? " LOW"
                    : result.riskScore >= 50
                    ? " MODERATE"
                    : " HIGH"}
                </p>
              </div>
            </div>

            <p className="text-xl mb-2">
              Wallet Personality: {result.personality}
            </p>

            <p className="text-xl mb-2">
              SOL Balance: {result.balance} SOL
            </p>

            <p className="text-xl mb-6">
              Last Activity:{" "}
              {result.lastActivity
                ? new Date(result.lastActivity * 1000).toLocaleString()
                : "No activity found"}
            </p>

            <div className="bg-black/40 rounded-lg p-5 mb-4">
              <h3 className="text-2xl font-bold mb-3">Personality Analysis</h3>
              <p className="text-lg leading-8">{result.personalityText}</p>
            </div>

            <div className="bg-black/40 rounded-lg p-5 mb-4">
              <h3 className="text-2xl font-bold mb-3">AI Summary</h3>
              <p className="text-lg leading-8">{result.aiSummary}</p>
            </div>

            <div className="bg-black/40 rounded-lg p-5 mb-4">
              <h3 className="text-2xl font-bold mb-4">
                Wallet Activity Trend
              </h3>

              <div className="space-y-3">
                {[
                  ["5 Days Ago", 35],
                  ["4 Days Ago", 48],
                  ["3 Days Ago", 60],
                  ["2 Days Ago", 72],
                  ["Today", result.riskScore],
                ].map(([label, value]: any, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span>{label}</span>
                      <span>{value}</span>
                    </div>

                    <div className="w-full bg-gray-700 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full ${
                          label === "Today" ? "bg-green-500" : "bg-blue-500"
                        }`}
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-black/40 rounded-lg p-5 mb-4">
              <h3 className="text-2xl font-bold mb-3">
                Portfolio Assets ({result.assetCount})
              </h3>

              {result.assets && result.assets.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {result.assets.slice(0, 10).map(
                    (asset: any, index: number) => (
                      <div
                        key={index}
                        className="border border-cyan-500/30 rounded-lg p-3 bg-gray-900/80"
                      >
                        {asset.name}
                      </div>
                    )
                  )}
                </div>
              ) : (
                <p>No assets found.</p>
              )}
            </div>

            <div className="bg-black/40 rounded-lg p-5">
              <h3 className="text-2xl font-bold mb-3">Wallet Roast</h3>
              <p className="text-lg leading-8 text-yellow-300">
                {result.roast}
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}