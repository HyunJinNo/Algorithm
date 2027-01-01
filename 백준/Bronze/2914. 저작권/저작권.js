const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString();

const [A, I] = input.split(" ").map(Number);

console.log(A * (I - 1) + 1);