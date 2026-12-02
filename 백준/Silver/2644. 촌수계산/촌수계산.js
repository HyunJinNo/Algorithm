const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const n = Number(input[0]); // 전체 사람의 수, 1 <= n <= 100
const [a, b] = input[1].split(" ").map(Number);
const m = Number(input[2]); // 부모 자식들 간의 관계의 개수
const graph = Array.from({ length: n + 1 }, () => []);

for (let i = 3; i < m + 3; i++) {
  const [x, y] = input[i].split(" ").map(Number);
  graph[x].push(y);
  graph[y].push(x);
}

const distance = Array(n + 1).fill(-1);
distance[a] = 0;

const dfs = (node) => {
  for (const nextNode of graph[node]) {
    if (distance[nextNode] === -1) {
      distance[nextNode] = distance[node] + 1;
      dfs(nextNode);
    }
  }
};

dfs(a);

console.log(distance[b]);