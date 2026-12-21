import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.PriorityQueue;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        int answer = 0;
        int N = Integer.parseInt(br.readLine()); // 카드 묶음의 수, 1 <= N <= 100,000
        PriorityQueue<Integer> pq = new PriorityQueue<Integer>();

        for (int iter = 0; iter < N; iter++) {
            pq.offer(Integer.parseInt(br.readLine()));
        }

        while (pq.size() > 1) {
            int a = pq.poll();
            int b = pq.poll();
            int sum = a + b;
            answer += sum;
            pq.offer(sum);
        }

        System.out.println(answer);
        br.close();
    }
}