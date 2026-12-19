const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const N = Number(input[0]); // 시험장의 개수, 1 <= N <= 1_000_000
const A = input[1].split(" ").map(Number);
const [B, C] = input[2].split(" ").map(Number);
let answer = N;

for (let i = 0; i < N; i++) {
  A[i] -= B;

  if (A[i] > 0) {
    answer += Math.ceil(A[i] / C);
  }
}

console.log(answer);