const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const N = Number(input[0]); // 통화의 개수, 1 <= N <= 20
const arr = input[1].split(" ").map(Number);
let totalY = 0;
let totalM = 0;

for (let i = 0; i < N; i++) {
  const num = arr[i];
  totalY += 10 * Math.ceil((num + 1) / 30);
  totalM += 15 * Math.ceil((num + 1) / 60);
}

if (totalY < totalM) {
  console.log(`Y ${totalY}`);
} else if (totalY > totalM) {
  console.log(`M ${totalM}`);
} else {
  // totalY === totalM
  console.log(`Y M ${totalY}`);
}