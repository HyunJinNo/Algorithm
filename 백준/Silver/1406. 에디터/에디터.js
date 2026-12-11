const path = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
const input = require("fs").readFileSync(path, "utf-8").toString().split("\n");

const str = input[0].trim();
const M = Number(input[1]); // 입력할 명령어의 개수, 1 <= M <= 500_000

class Node {
  constructor(value, prev = null, next = null) {
    this.value = value;
    this.prev = prev;
    this.next = next;
  }
}

let head = new Node("", null, null);
let cursor = head;

for (let i = 0; i < str.length; i++) {
  const newNode = new Node(str[i], cursor, null);
  cursor.next = newNode;
  cursor = newNode;
}

for (let i = 2; i < M + 2; i++) {
  const [a, b] = input[i].trim().split(" ");

  if (a === "L") {
    if (cursor.prev !== null) {
      cursor = cursor.prev;
    }
  } else if (a === "D") {
    if (cursor.next !== null) {
      cursor = cursor.next;
    }
  } else if (a === "B") {
    if (cursor.value !== "") {
      cursor.prev.next = cursor.next;

      if (cursor.next !== null) {
        cursor.next.prev = cursor.prev;
      }

      cursor = cursor.prev;
    }
  } else {
    const newNode = new Node(b, cursor, cursor.next);

    if (cursor.next !== null) {
      cursor.next.prev = newNode;
    }

    cursor.next = newNode;
    cursor = cursor.next;
  }
}

let answer = "";
cursor = head;

while (cursor !== null) {
  answer += cursor.value;
  cursor = cursor.next;
}

console.log(answer);