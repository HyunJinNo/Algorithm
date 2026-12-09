const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const T = Number(input[0]); // 테스트 케이스의 수, 1 <= T <= 50
let index = 1;
let answer = "";

const getDistance = (a, b) => {
  let distance = 0;

  for (let i = 0; i < 4; i++) {
    if (a[i] !== b[i]) {
      distance++;
    }
  }

  return distance;
};

for (let iter = 0; iter < T; iter++) {
  const N = Number(input[index++]); // 학생의 수, 3 <= N <= 100_000
  const arr = input[index++].trim().split(" ");

  if (N >= 33) {
    answer += "0\n";
  } else {
    let minValue = Infinity;

    for (let i = 0; i < N - 2; i++) {
      for (let j = i + 1; j < N - 1; j++) {
        for (let k = j + 1; k < N; k++) {
          minValue = Math.min(
            minValue,
            getDistance(arr[i], arr[j]) + getDistance(arr[j], arr[k]) + getDistance(arr[i], arr[k]),
          );
        }
      }
    }

    answer += `${minValue}\n`;
  }
}

console.log(answer);