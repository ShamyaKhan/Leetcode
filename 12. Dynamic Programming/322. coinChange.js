function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);

  // Base case
  dp[0] = 0;

  // Build the DP array
  for (let i = 1; i <= amount; i++) {
    for (let coin of coins) {
      if (i >= coin) {
        dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      }
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}
