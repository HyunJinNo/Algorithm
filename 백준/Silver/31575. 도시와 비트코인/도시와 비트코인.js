const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

// N: 가로 크기, 1 <= N <= 300
// M: 세로 크기, 1 <= M <= 300
const [N, M] = input[0].split(" ").map(Number);
const arr = [];
let answer = "No";

for (let i = 1; i <= M; i++) {
  arr.push(input[i].split(" ").map(Number));
}

const solution = (row, col) => {
  if (answer === "Yes") {
    return;
  }

  if (row === M - 1 && col === N - 1) {
    answer = "Yes";
    return;
  }

  arr[row][col] = 0;

  if (row + 1 < M && arr[row + 1][col] === 1) {
    solution(row + 1, col);
  }

  if (col + 1 < N && arr[row][col + 1] === 1) {
    solution(row, col + 1);
  }
};

solution(0, 0);
console.log(answer);