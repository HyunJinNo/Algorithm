const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const N = Number(input[0]); // 단어의 수, 1 <= N <= 100
let answer = 0;

for (let i = 1; i <= N; i++) {
  const stack = [];
  const word = input[i].trim();

  for (const c of word) {
    if (c === "A") {
      if (stack.length > 0 && stack[stack.length - 1] === "A") {
        stack.pop();
      } else {
        stack.push(c);
      }
    } else {
      if (stack.length > 0 && stack[stack.length - 1] === "B") {
        stack.pop();
      } else {
        stack.push(c);
      }
    }
  }

  if (stack.length === 0) {
    answer++;
  }
}

console.log(answer);