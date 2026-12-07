const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString();

const N = Number(input); // 지불해야하는 금액, 0 <= N <= 100_000
const arr = Array(N + 1).fill(0);
arr[1] = 1;
arr[2] = 1;
arr[3] = 2;
arr[4] = 2;
arr[5] = 1;
arr[6] = 2;
arr[7] = 1;

for (let i = 8; i <= N; i++) {
  if (arr[i] !== 0) {
    continue;
  }

  arr[i] = Math.min(arr[i - 1], arr[i - 2], arr[i - 5], arr[i - 7]) + 1;
}

console.log(arr[N]);