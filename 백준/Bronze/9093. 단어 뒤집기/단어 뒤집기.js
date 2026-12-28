const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const T = Number(input[0]);

for (let i = 1; i <= T; i++) {
  let str = "";
  const arr = input[i].trim().split(" ");

  for (const word of arr) {
    str += `${word.split("").reverse().join("")} `;
  }

  console.log(str.trim());
}