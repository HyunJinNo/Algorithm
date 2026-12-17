const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

// 2 <= N <= 1_000
// 2 <= M <= 1_000
const [N, M] = input[0].split(" ").map(Number);
const arr = [];
let answer = 0;

for (let i = 1; i <= N; i++) {
  arr.push(input[i].split(" ").map(Number));
}

const traverse = (row, col) => {
  const stack = [[row, col]];

  while (stack.length > 0) {
    const [r, c] = stack.pop();
    arr[r][c] = 1;

    if (arr[(r + N - 1) % N][c] === 0) {
      stack.push([(r + N - 1) % N, c]);
    }

    if (arr[(r + 1) % N][c] === 0) {
      stack.push([(r + 1) % N, c]);
    }

    if (arr[r][(c + M - 1) % M] === 0) {
      stack.push([r, (c + M - 1) % M]);
    }

    if (arr[r][(c + 1) % M] === 0) {
      stack.push([r, (c + 1) % M]);
    }
  }
};

for (let row = 0; row < N; row++) {
  for (let col = 0; col < M; col++) {
    if (arr[row][col] === 0) {
      answer++;
      traverse(row, col);
    }
  }
}

console.log(answer);