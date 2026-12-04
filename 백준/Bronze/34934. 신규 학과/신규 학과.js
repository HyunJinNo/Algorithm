const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");
const N = Number(input[0]); // 학과의 수, 1 <= N <= 54

for (let i = 1; i <= N; i++) {
  const [a, b] = input[i].split(" ");
  const year = Number(b); // 2001 <= year <= 2026

  if (year === 2026) {
    console.log(a);
    break;
  }
}