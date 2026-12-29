const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

// 1 <= M <= 100
// 1 <= N <= 100
// 1 <= K <= 100
const [M, N, K] = input[0].split(" ").map(Number);
const arr = Array.from({ length: M }, () => Array(N).fill(1));

for (let i = 1; i <= K; i++) {
  const [x1, y1, x2, y2] = input[i].split(" ").map(Number);

  for (let row = y1; row < y2; row++) {
    for (let col = x1; col < x2; col++) {
      arr[row][col] = 0;
    }
  }
}

let count = 0;
let size = 0;
const area = [];

const solution = (row, col) => {
  arr[row][col] = 0;
  size++;

  if (row - 1 >= 0 && arr[row - 1][col] === 1) {
    solution(row - 1, col);
  }

  if (row + 1 < M && arr[row + 1][col] === 1) {
    solution(row + 1, col);
  }

  if (col - 1 >= 0 && arr[row][col - 1] === 1) {
    solution(row, col - 1);
  }

  if (col + 1 < N && arr[row][col + 1] === 1) {
    solution(row, col + 1);
  }
};

for (let row = 0; row < M; row++) {
  for (let col = 0; col < N; col++) {
    if (arr[row][col] === 1) {
      solution(row, col);
      count++;
      area.push(size);
      size = 0;
    }
  }
}

area.sort((a, b) => a - b);

console.log(count);
console.log(area.join(" ").trim());