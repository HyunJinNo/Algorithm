const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const N = Number(input[0]); // 학생의 수, 1 <= N <= 100_000
const arr = [];

for (let i = 1; i <= N; i++) {
  const [name, a, b, c] = input[i].split(" ");
  const score1 = Number(a);
  const score2 = Number(b);
  const score3 = Number(c);
  arr.push({ name, score1, score2, score3 });
}

arr.sort((a, b) => {
  if (a.score1 !== b.score1) {
    return b.score1 - a.score1;
  } else if (a.score2 !== b.score2) {
    return a.score2 - b.score2;
  } else if (a.score3 !== b.score3) {
    return b.score3 - a.score3;
  } else {
    if (a.name < b.name) {
      return -1;
    } else if (a.name > b.name) {
      return 1;
    } else {
      return 0;
    }
  }
});

console.log(arr.reduce((str, student) => str + `${student.name}\n`, "").trim());