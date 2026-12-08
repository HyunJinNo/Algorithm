const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString();

let T = Number(input); // 1 <= T <= 10_000
let answer = [0, 0, 0];

answer[0] = Math.floor(T / 300);
T -= Math.floor(T / 300) * 300;

answer[1] = Math.floor(T / 60);
T -= Math.floor(T / 60) * 60;

if (T % 10 !== 0) {
  console.log(-1);
} else {
  answer[2] = T / 10;
  console.log(answer.join(" ").trim());
}