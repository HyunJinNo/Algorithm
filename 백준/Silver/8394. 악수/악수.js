const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString();
const N = Number(input); // 1 <= n <= 10_000_000

if (N === 1) {
  console.log(1);
} else if (N === 2) {
  console.log(2);
} else {
  let num1 = 1;
  let num2 = 2;

  for (let num = 3; num <= N; num++) {
    let sum = (num1 + num2) % 10;
    num1 = num2;
    num2 = sum;
  }

  console.log(num2);
}