import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.Arrays;
import java.util.PriorityQueue;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        int[] temp = Arrays.stream(br.readLine().split(" ")).mapToInt(Integer::parseInt).toArray();
        int n = temp[0]; // 1 <= n <= 1,000
        int m = temp[1]; // 1 <= n <= 1,000
        int[][] arr = new int[n][m];

        for (int i = 0; i < n; i++) {
            arr[i] = Arrays.stream(br.readLine().split(" ")).mapToInt(Integer::parseInt).toArray();
        }

        int k = Integer.parseInt(br.readLine());
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> b[2] - a[2]); // [row, col, value]
        StringBuilder sb = new StringBuilder();

        for (int row = 0; row < n; row++) {
            pq.offer(new int[]{row, 0, arr[row][0]});
            arr[row][0] = 0;

            if (arr[row][m - 1] != 0) {
                pq.offer(new int[]{row, m - 1, arr[row][m - 1]});
                arr[row][m - 1] = 0;
            }
        }

        for (int col = 1; col < m - 1; col++) {
            if (arr[0][col] != 0) {
                pq.offer(new int[]{0, col, arr[0][col]});
                arr[0][col] = 0;
            }

            if (arr[n - 1][col] != 0) {
                pq.offer(new int[]{n - 1, col, arr[n - 1][col]});
                arr[n - 1][col] = 0;
            }
        }

        for (int iter = 0; iter < k; iter++) {
            temp = pq.poll();
            int row = temp[0];
            int col = temp[1];
            sb.append((row + 1) + " " + (col + 1)).append("\n");

            if (row - 1 >= 0 && arr[row - 1][col] != 0) {
                pq.offer(new int[]{row - 1, col, arr[row - 1][col]});
                arr[row - 1][col] = 0;
            }

            if (row + 1 < n && arr[row + 1][col] != 0) {
                pq.offer(new int[]{row + 1, col, arr[row + 1][col]});
                arr[row + 1][col] = 0;
            }

            if (col - 1 >= 0 && arr[row][col - 1] != 0) {
                pq.offer(new int[]{row, col - 1, arr[row][col - 1]});
                arr[row][col - 1] = 0;
            }

            if (col + 1 < m && arr[row][col + 1] != 0) {
                pq.offer(new int[]{row, col + 1, arr[row][col + 1]});
                arr[row][col + 1] = 0;
            }
        }

        System.out.println(sb.toString().trim());
        br.close();
    }
}