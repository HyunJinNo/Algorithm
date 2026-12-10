const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const N = Number(input[0]); // 1 <= N <= 1_000_000
const stack = [];
let answer = 0;

for (let i = 1; i <= N; i++) {
  const [num, A, T] = input[i].split(" ").map(Number);

  if (num === 1) {
    stack.push([A, T]);
  }

  if (stack.length > 0) {
    stack[stack.length - 1][1]--;

    if (stack[stack.length - 1][1] === 0) {
      answer += stack.pop()[0];
    }
  }
}

console.log(answer);