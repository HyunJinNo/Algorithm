const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString();

// 1 <= x <= 12
// 1 <= y <= 31
const [x, y] = input.split(" ").map(Number);
const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
let totalDays = y - 1;

for (let i = 0; i < x - 1; i++) {
  totalDays += days[i];
}

switch (totalDays % 7) {
  case 0:
    console.log("MON");
    break;
  case 1:
    console.log("TUE");
    break;
  case 2:
    console.log("WED");
    break;
  case 3:
    console.log("THU");
    break;
  case 4:
    console.log("FRI");
    break;
  case 5:
    console.log("SAT");
    break;
  case 6:
    console.log("SUN");
    break;
  default:
    break;
}