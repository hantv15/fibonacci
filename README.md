# Báo Cáo Phân Tích Thuật Toán Fibonacci

## 1. Tổng Quan Thuật Toán

Thuật toán `fibonacciBottomUp(n)` được thiết kế để tính **Số Fibonacci thứ $n$** bằng phương pháp **Quy hoạch Động (Dynamic Programming - Bottom-Up)** với sự tối ưu hóa không gian lưu trữ.

Phương pháp này tuân theo công thức truy hồi cơ bản của dãy Fibonacci: $F(i) = F(i-1) + F(i-2)$, bắt đầu từ các điều kiện cơ sở $F(0) = 0$ và $F(1) = 1$.

- **Nguyên tắc Hoạt động:** Thuật toán tính toán các giá trị Fibonacci theo thứ tự tăng dần, từ $F(2)$ cho đến $F(n)$.
- **Tối ưu hóa Không gian (O(1) Space):** Chỉ sử dụng ba biến hằng số (`prev2`, `prev1`, `current`) để lưu trữ hai giá trị trước đó cần thiết cho lần tính toán tiếp theo.
- **Xử lý số lớn (BigInt):** Đảm bảo tính toán chính xác các số Fibonacci có giá trị rất lớn.

---

## 2. Phân Tích Độ Phức Tạp

### 2.1. Độ Phức Tạp Thời Gian (Time Complexity)

Độ phức tạp thời gian được xác định bởi vòng lặp chính chạy $n-1$ lần, mỗi lần lặp thực hiện các thao tác hằng số.

$$\text{Độ phức tạp thời gian} = O(n)$$

Thời gian thực thi tăng trưởng tuyến tính với giá trị đầu vào $n$.

### 2.2. Độ Phức Tạp Không Gian (Space Complexity)

Thuật toán chỉ sử dụng một số lượng cố định các biến lưu trữ, không phụ thuộc vào giá trị của $n$.

$$\text{Độ phức tạp không gian} = O(1)$$

Đây là độ phức tạp không gian tối ưu.

---

## 3\. Cài Đặt và Thực Thi

### 3.1. Yêu Cầu

Dự án được xây dựng và kiểm tra trên nền tảng Node.js.

- **Node.js**: v22.17.1 trở lên

### 3.2. Cấu Trúc Dự Án

```bash
git clone https://github.com/hantv15/fibonacci.git
```

```
/fibonacci
├── main.js
└── README.md
```

### 3.3. Hướng Dẫn Chạy Code

1.  **Mở Terminal** (hoặc Command Prompt) và điều hướng đến thư mục dự án (ví dụ: `cd /fibonacci`).
2.  **Thực thi lệnh** sau để chạy các bài kiểm tra hiệu suất và in kết quả ra console:

<!-- end list -->

```bash
node main.js
```

## 4. Kết Quả Thực Thi và Hiệu Suất

Kết quả được thu thập bằng cách thực thi hàm `fibonacciBottomUp(n)` trên môi trường **Node.js** và đo lường thời gian thực thi.

### 4.1. Dữ Liệu Log Kiểm Tra Thời Gian

Dưới đây là thời gian thực thi chi tiết (qua `console.time/timeEnd`) cho mỗi lần chạy trong tổng số 10 lần chạy thử nghiệm:

|  $n$   | Lần chạy |       Thời gian (ms)       |       $F(n)$       |
| :----: | :------: | :------------------------: | :----------------: |
| **4**  |  10 lần  |   Min: 0ms, Max: 0.001ms   |       **3**        |
| **10** |  10 lần  | Min: 0.001ms, Max: 0.182ms |       **55**       |
| **20** |  10 lần  | Min: 0.001ms, Max: 0.002ms |      **6765**      |
| **50** |  10 lần  | Min: 0.001ms, Max: 0.002ms | **12,586,269,025** |

> _Lưu ý: Thời gian chạy đầu tiên (run_0) thường cao hơn do quá trình khởi tạo JIT/Cache của môi trường thực thi._

### 4.2. Đánh Giá Hiệu Suất Tập Trung ($n=50$)

Phần kiểm tra tập trung sử dụng `performance.now()` cho độ chính xác cao hơn để tính toán thời gian trung bình.

| Tiêu chí                                   | Kết quả                                               |
| :----------------------------------------- | :---------------------------------------------------- |
| **Giá trị $n$**                            | $N_{TARGET} = 50$                                     |
| **Kết quả $F(50)$**                        | $12,586,269,025$                                      |
| **Thời gian thực thi trung bình (10 lần)** | **0.001 ms**                                          |
| **Đánh giá yêu cầu**                       | Đạt yêu cầu: Thời gian thực thi trung bình **< 1ms**. |

**Phân tích Kết quả:**

- Thời gian thực thi trung bình **0.001 ms** là một kết quả xuất sắc, xác nhận độ hiệu quả của thuật toán $O(n)$ khi xử lý giá trị $n=50$.
- Kết quả này chứng minh rằng phương pháp Quy hoạch Động Bottom-Up với tối ưu hóa không gian là một giải pháp cực kỳ nhanh và tiết kiệm bộ nhớ cho việc tính toán số Fibonacci.

---

## 5. Kết Luận

| Tiêu chí                   | Đánh giá                                                                     |
| :------------------------- | :--------------------------------------------------------------------------- |
| **Tính Đúng đắn**          | Đạt, tính toán chính xác $F(n)$ (BigInt).                                    |
| **Độ Phức tạp Thời gian**  | Tối ưu ($O(n)$).                                                             |
| **Độ Phức tạp Không gian** | Tối ưu ($O(1)$).                                                             |
| **Hiệu suất Thực tế**      | **Đạt yêu cầu**, với thời gian thực thi trung bình **0.001 ms** cho $F(50)$. |
