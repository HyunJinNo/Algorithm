const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const N = Number(input[0]); // 2 <= N <= 100
const arr = [];
let maxHeight = 0;
let answer = 1;

for (let i = 1; i <= N; i++) {
  arr.push(input[i].split(" ").map(Number));
}

for (let row = 0; row < N; row++) {
  for (let col = 0; col < N; col++) {
    maxHeight = Math.max(maxHeight, arr[row][col]);
  }
}

for (let height = maxHeight - 1; height > 0; height--) {
  const visited = Array.from({ length: N }, () => Array(N).fill(false));
  let count = 0;

  const dfs = (row, col) => {
    visited[row][col] = true;

    if (row - 1 >= 0 && arr[row - 1][col] > height && !visited[row - 1][col]) {
      dfs(row - 1, col);
    }

    if (row + 1 < N && arr[row + 1][col] > height && !visited[row + 1][col]) {
      dfs(row + 1, col);
    }

    if (col - 1 >= 0 && arr[row][col - 1] > height && !visited[row][col - 1]) {
      dfs(row, col - 1);
    }

    if (col + 1 < N && arr[row][col + 1] > height && !visited[row][col + 1]) {
      dfs(row, col + 1);
    }
  };

  for (let row = 0; row < N; row++) {
    for (let col = 0; col < N; col++) {
      if (arr[row][col] > height && !visited[row][col]) {
        count++;
        dfs(row, col);
      }
    }
  }

  answer = Math.max(answer, count);
}

console.log(answer);