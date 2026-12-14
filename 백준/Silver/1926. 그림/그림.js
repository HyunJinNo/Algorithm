const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

// 세로 크기, 1 <= n <= 500
// 가로 크기, 1 <= m <= 500
const [n, m] = input[0].split(" ").map(Number);
const arr = [];

for (let i = 1; i <= n; i++) {
  arr.push(input[i].split(" ").map(Number));
}

let count = 0; // 그림의 개수
let maxArea = 0; // 가장 넓은 그림의 넓이

const getArea = (row, col) => {
  let area = 1;
  arr[row][col] = 0;

  if (row - 1 >= 0 && arr[row - 1][col] === 1) {
    area += getArea(row - 1, col);
  }

  if (row + 1 < n && arr[row + 1][col] === 1) {
    area += getArea(row + 1, col);
  }

  if (col - 1 >= 0 && arr[row][col - 1] === 1) {
    area += getArea(row, col - 1);
  }

  if (col + 1 < m && arr[row][col + 1] === 1) {
    area += getArea(row, col + 1);
  }

  return area;
};

for (let row = 0; row < n; row++) {
  for (let col = 0; col < m; col++) {
    if (arr[row][col] === 1) {
      count++;
      maxArea = Math.max(maxArea, getArea(row, col));
    }
  }
}

console.log(count);
console.log(maxArea);