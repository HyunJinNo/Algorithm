const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

let answer = "";

for (let i = 0; i < 3; i++) {
  const arr = input[i].split(" ").map(Number);
  const sum = arr.reduce((total, current) => total + current, 0);

  switch (sum) {
    case 0:
      answer += "D\n";
      break;
    case 1:
      answer += "C\n";
      break;
    case 2:
      answer += "B\n";
      break;
    case 3:
      answer += "A\n";
      break;
    case 4:
      answer += "E\n";
      break;
    case 5:
      break;
    default:
      break;
  }
}

console.log(answer.trim());