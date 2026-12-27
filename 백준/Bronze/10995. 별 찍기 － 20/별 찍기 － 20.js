const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString();

const N = Number(input); // 1 <= N <= 100
let answer = "";

for (let i = 1; i <= N; i++) {
  if (i % 2 === 1) {
    answer += "* ".repeat(N).trim() + "\n";
  } else {
    answer += " *".repeat(N) + "\n";
  }
}

console.log(answer.trim());