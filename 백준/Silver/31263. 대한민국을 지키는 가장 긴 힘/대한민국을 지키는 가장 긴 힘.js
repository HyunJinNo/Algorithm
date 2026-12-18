const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const N = Number(input[0]); // 수의 자릿수, 1 <= N <= 5_000
const S = input[1].trim();
const cache = Array(N).fill(-1);

const solution = (index) => {
  if (index === N) {
    return 0;
  } else if (cache[index] !== -1) {
    return cache[index];
  } else if (S[index] === "0") {
    return Infinity;
  }

  let result = Infinity;

  if (index + 3 <= N) {
    const num = Number(S.substring(index, index + 3));

    if (num >= 1 && num <= 641) {
      result = Math.min(result, 1 + solution(index + 3));
    }
  }

  if (index + 2 <= N) {
    result = Math.min(result, 1 + solution(index + 2));
  }

  result = Math.min(result, 1 + solution(index + 1));
  cache[index] = result;

  return result;
};

console.log(solution(0));