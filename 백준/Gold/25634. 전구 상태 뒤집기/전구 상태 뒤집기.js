const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const N = Number(input[0]); // 전구의 개수, 1 <= N <= 200_000
const a = input[1].split(" ").map(Number); // 1 <= a[i] <= 5_000
const b = input[2].split(" ").map(Number);
const dp = Array(N).fill(0);
let answer = 0;

for (let i = 0; i < N; i++) {
  if (i === 0) {
    if (b[i] === 1) {
      answer += a[i];
      dp[i] = -a[i];
    } else {
      dp[i] = a[i];
    }
  } else {
    if (b[i] === 1) {
      answer += a[i];
      dp[i] = Math.max(dp[i - 1] - a[i], -a[i]);
    } else {
      dp[i] = Math.max(dp[i - 1] + a[i], a[i]);
    }
  }
}

console.log(answer + Math.max(...dp));