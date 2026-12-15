const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const N = Number(input[0]); // 버튼을 누른 횟수, 1 <= N <= 1_000_000
const stack = [];
let answer = "";

for (let i = 1; i <= N; i++) {
  const [a, b] = input[i].trim().split(" ");

  if (a === "3") {
    if (stack.length > 0) {
      stack.pop();
    }
  } else {
    stack.push([a, b]);
  }
}

for (const [a, b] of stack) {
  if (a === "1") {
    answer = answer + b;
  } else {
    answer = b + answer;
  }
}

console.log(answer === "" ? 0 : answer);