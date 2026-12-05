const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const N = Number(input[0]); // 펼쳐진 카드의 개수, 1 <= N <= 100_000
const arr = Array(4).fill(0);
let answer = "NO";

for (let i = 1; i <= N; i++) {
  const [S, X] = input[i].split(" ");
  const num = Number(X); // 1 <= num <= 5

  switch (S) {
    case "STRAWBERRY":
      arr[0] += num;
      break;
    case "BANANA":
      arr[1] += num;
      break;
    case "LIME":
      arr[2] += num;
      break;
    default: // case "PLUM"
      arr[3] += num;
      break;
  }
}

for (let i = 0; i < 4; i++) {
  if (arr[i] === 5) {
    answer = "YES";
    break;
  }
}

console.log(answer);