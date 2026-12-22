import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.Arrays;
import java.util.PriorityQueue;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        String[] temp = br.readLine().split(" ");
        int n = Integer.parseInt(temp[0]); // 카드의 개수, 2 <= n <= 1,000
        int m = Integer.parseInt(temp[1]); // 카드 합체 횟수, 0 <= m <= 15 * n
        PriorityQueue<Long> pq = new PriorityQueue<>();

        long[] a = Arrays.stream(br.readLine().split(" ")).mapToLong(Long::parseLong).toArray();
        long answer = 0;

        for (long num : a) {
            answer += num;
            pq.offer(num);
        }

        for (int iter = 0; iter < m; iter++) {
            long num1 = pq.poll();
            long num2 = pq.poll();
            answer += num1 + num2;

            pq.offer(num1 + num2);
            pq.offer(num1 + num2);
        }

        System.out.println(answer);
        br.close();
    }
}