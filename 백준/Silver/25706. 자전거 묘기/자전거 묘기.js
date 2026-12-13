const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const N = Number(input[0]); // 1 <= N <= 200_000
const height = input[1].split(" ").map(Number); // 0 <= height[i] <= 200_000
const arr = Array(N).fill(1);

for (let i = N - 1; i >= 0; i--) {
  if (i + height[i] + 1 < N) {
    arr[i] += arr[i + height[i] + 1];
  }
}

console.log(arr.join(" ").trim());