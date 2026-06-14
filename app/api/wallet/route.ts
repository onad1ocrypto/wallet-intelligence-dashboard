export async function POST(req: Request) {
  const { wallet } = await req.json();

  const rpcUrl = `https://mainnet.helius-rpc.com/?api-key=${process.env.HELIUS_API_KEY}`;

  const balanceRes = await fetch(rpcUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "getBalance",
      params: [wallet],
    }),
  });

  const balanceData = await balanceRes.json();

  const txRes = await fetch(rpcUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 2,
      method: "getSignaturesForAddress",
      params: [wallet, { limit: 20 }],
    }),
  });

  const txData = await txRes.json();

  const assetsRes = await fetch(rpcUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 3,
      method: "getAssetsByOwner",
      params: {
        ownerAddress: wallet,
        page: 1,
        limit: 20,
      },
    }),
  });

  const assetsData = await assetsRes.json();

  const balanceLamports = balanceData.result?.value || 0;
  const balanceSol = balanceLamports / 1000000000;
  const transactionCount = txData.result?.length || 0;
  const lastActivity = txData.result?.[0]?.blockTime || null;

  const assets =
    assetsData.result?.items?.map((item: any) => ({
      name: item.content?.metadata?.name || "Unknown Asset",
    })) || [];

  let riskScore = 50;

  if (balanceSol >= 1) riskScore += 10;
  if (transactionCount >= 10) riskScore += 20;
  if (transactionCount < 3) riskScore -= 20;
  if (!lastActivity) riskScore -= 15;
  if (assets.length > 10) riskScore += 5;

  riskScore = Math.max(0, Math.min(100, riskScore));

  let walletType = "👤 Casual User";

  if (balanceSol > 100) walletType = "🐋 Whale Wallet";
  else if (transactionCount >= 15 && balanceSol < 0.05)
    walletType = "🎯 Airdrop Hunter";
  else if (riskScore >= 80) walletType = "⚡ Active Trader";
  else if (riskScore >= 60) walletType = "📈 Normal Wallet";
  else if (riskScore >= 30) walletType = "😴 Low Activity Wallet";
  else walletType = "🚨 Dormant / Risky Wallet";

  let personality = "The Explorer";
  let personalityText =
    "This wallet shows normal Solana activity and looks like a user exploring the ecosystem.";

  if (balanceSol > 100) {
    personality = "The Whale";
    personalityText =
      "This wallet holds a large SOL balance and may belong to a serious trader, investor, or treasury.";
  } else if (transactionCount >= 15 && balanceSol < 0.05) {
    personality = "The Airdrop Hunter";
    personalityText =
      "High activity with a very small SOL balance suggests this wallet may be farming tasks, testing protocols, or hunting future airdrops.";
  } else if (riskScore >= 80) {
    personality = "The Active Trader";
    personalityText =
      "This wallet shows strong activity and looks like it regularly interacts with Solana protocols.";
  } else if (transactionCount < 3) {
    personality = "The Sleeper";
    personalityText =
      "This wallet has very little recent activity, so it may be new, inactive, or rarely used.";
  }

  let copyTradeRating = "🔴 NOT RECOMMENDED";
  let copyTradeReason =
    "This wallet does not show enough strong signals to be used as a copy-trading reference.";

  if (balanceSol > 10 && transactionCount >= 10 && assets.length >= 5) {
    copyTradeRating = "🟢 RECOMMENDED";
    copyTradeReason =
      "This wallet has healthy capital, consistent activity, and a diversified asset profile.";
  } else if (transactionCount >= 15 && balanceSol < 0.05) {
    copyTradeRating = "🔴 NOT RECOMMENDED";
    copyTradeReason =
      "This wallet is very active but holds very little SOL, which suggests farming or low-capital activity rather than strong trading conviction.";
  } else if (riskScore >= 70 && balanceSol >= 1) {
    copyTradeRating = "🟡 WATCHLIST";
    copyTradeReason =
      "This wallet shows good activity, but the capital level is still not strong enough for a confident copy-trade signal.";
  }

  let archetype = "Explorer";
  let confidence = 70;
  let traits = ["Normal activity", "Basic Solana usage", "Mixed portfolio"];

  if (balanceSol > 100) {
    archetype = "Whale";
    confidence = 95;
    traits = ["Large SOL balance", "High capital", "Market-moving potential"];
  } else if (transactionCount >= 15 && balanceSol < 0.05) {
    archetype = "Airdrop Hunter";
    confidence = 92;
    traits = ["High activity", "Low SOL balance", "Many ecosystem interactions"];
  } else if (riskScore >= 80) {
    archetype = "Active Trader";
    confidence = 88;
    traits = ["Frequent activity", "Strong engagement", "Protocol interaction"];
  } else if (transactionCount < 3) {
    archetype = "Sleeper Wallet";
    confidence = 85;
    traits = ["Low activity", "Few transactions", "Limited wallet history"];
  }

  const aiSummary = `This wallet looks like a ${walletType}. It has ${transactionCount} recent transactions, holds ${balanceSol.toFixed(
    4
  )} SOL, and has ${assets.length} detected assets. Based on the current activity, the risk score is ${riskScore}/100.`;

  const roast =
    balanceSol < 0.01 && transactionCount >= 10
      ? "Active wallet detected, but the SOL balance is fighting for survival."
      : balanceSol > 100
      ? "Whale behavior detected. This wallet probably moves markets while we refresh charts."
      : assets.length > 10
      ? "This wallet collects assets like a dragon collects treasure."
      : "This wallet looks normal. No dramatic degen behavior detected yet.";

  return Response.json({
    balance: balanceSol,
    transactionCount,
    lastActivity,
    riskScore,
    walletType,
    aiSummary,
    roast,
    personality,
    personalityText,
    assets,
    assetCount: assets.length,
    copyTradeRating,
    copyTradeReason,
    archetype,
    confidence,
    traits,
  });
}