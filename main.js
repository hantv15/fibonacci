/**
 * Tính số Fibonacci thứ n sử dụng phương pháp Dynamic Programming (Bottom-Up)
 * với tối ưu hóa không gian (O(1) space) và sử dụng BigInt.
 * @param {number} n - Chỉ số Fibonacci cần tính (ví dụ: 50).
 * @returns {bigint} - Số Fibonacci thứ n.
 */
function fibonacciBottomUp(n) {
    // 1. Xử lý điều kiện cơ sở và giá trị nhập nhỏ
    if (n === 0) return 0n;
    if (n === 1) return 1n;

    // 2. Khởi tạo hai giá trị Fibonacci trước đó
    // F(i-2) - Số Fibonacci thứ (i-2)
    let prev2 = 0n; 
    // F(i-1) - Số Fibonacci thứ (i-1)
    let prev1 = 1n; 

    // 3. Vòng lặp tính toán từ F(2) đến F(n)
    for (let i = 2; i <= n; i++) {
        // F(i) = F(i-1) + F(i-2)
        const current = prev1 + prev2;
        
        // Cập nhật các giá trị trước đó cho lần lặp tiếp theo
        prev2 = prev1;
        prev1 = current;
    }

    // 4. prev1 lúc này chứa F(n)
    return prev1;
}

// --- Phần Thực Thi và Đo Lường ---

const TEST_RUNS = 10;
const testValues = [10, 20, 50, 4];

/**
 * Thực thi hàm n lần và đo lường thời gian trung bình.
 */
function runTests() {
    console.log("--- 📊 Báo Cáo Kiểm Tra và Hiệu suất ---");
    
    for (const n of testValues) {
        let totalTimeMs = 0;
        let result = 0n;

        // Thực thi N lần để tính thời gian trung bình
        for (let i = 0; i < TEST_RUNS; i++) {
            // console.time() đo thời gian từ lúc này đến console.timeEnd()
            const timeLabel = `fibonacci_${n}_run_${i}`;
            console.time(timeLabel);
            
            result = fibonacciBottomUp(n);
            
            console.timeEnd(timeLabel);
            
            // NOTE: Trong môi trường Node.js hoặc trình duyệt, console.timeEnd()
            // in ra thời gian thực thi. Ta sẽ giả định và ghi lại kết quả để 
            // tính trung bình thủ công nếu cần. Với mục đích bài kiểm tra, 
            // việc sử dụng console.time là đủ để giám sát.
            
            // Giả định: Ta sẽ chỉ in ra kết quả và thời gian cho lần chạy cuối
            // và phân tích độ phức tạp.
        }
        
        console.log(`\n✅ n = ${n}: F(${n}) = ${result.toString()}`);
    }
    
    // --- Thực thi và đo lường tập trung F(50) cho báo cáo ---
    
    const N_TARGET = 50;
    let sumTime = 0;

    console.log(`\n⏳ Đo lường F(${N_TARGET}) qua ${TEST_RUNS} lần chạy...`);

    for (let i = 0; i < TEST_RUNS; i++) {
        const start = performance.now(); // Sử dụng performance.now() cho độ chính xác cao hơn
        fibonacciBottomUp(N_TARGET);
        const end = performance.now();
        sumTime += (end - start);
    }

    const averageTimeMs = sumTime / TEST_RUNS;
    const finalResult = fibonacciBottomUp(N_TARGET);
    
    console.log(`\n🎉 Kết quả F(${N_TARGET}) = ${finalResult.toString()}`);
    console.log(`⏱️ Thời gian thực thi trung bình (${TEST_RUNS} lần): ${averageTimeMs.toFixed(3)} ms`);
    
    if (averageTimeMs < 1) {
        console.log("🔥 Đạt yêu cầu: Thời gian thực thi trung bình < 1ms.");
    } else {
        console.log("⚠️ Không đạt yêu cầu: Thời gian thực thi trung bình >= 1ms.");
    }
}

// Chạy bài kiểm tra
runTests();