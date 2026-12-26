const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

let sum = 0;
let minOdd = Infinity;

for (let i = 0; i < 7; i++) {
  const num = Number(input[i]);

  if (num % 2 === 1) {
    sum += num;
    minOdd = Math.min(minOdd, num);
  }
}

if (sum === 0) {
  console.log(-1);
} else {
  console.log(sum);
  console.log(minOdd);
}