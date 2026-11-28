# Cứ 0,2 giây giữ thêm 50 MB RAM và in ra đã giữ bao nhiêu, cho tới khi bị kernel giết, hoặc giữ đủ 4.950 MB thì dừng.
# Chỉ chạy trong giới hạn của systemd-run như trong bài, đừng chạy khi không có giới hạn ấy, nhất là trên server thật.
import time

held = []
for i in range(1, 100):
    held.append(bytearray(50 * 1024 * 1024))
    print("held", i * 50, "MB", flush=True)
    time.sleep(0.2)
