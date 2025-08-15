import tkinter as tk
from tkinter import ttk, scrolledtext, messagebox, filedialog
import threading
import time
import queue
from datetime import datetime
import random
import os

try:
    from scapy.all import sniff, IP, TCP, UDP, ICMP
    SCAPY_AVAILABLE = True
except ImportError:
    SCAPY_AVAILABLE = False


class PacketMonitor:
    def __init__(self, root):
        self.root = root

        today_str = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        self.root.title(f"🛡️ Packet Monitor - مراقب الحزم [{today_str}]")
        self.root.geometry("1000x700")
        self.root.configure(bg="#f0f0f0")

        self.is_capturing = False
        self.packet_queue = queue.Queue()
        self.packet_count = 0
        self.stats = {'tcp': 0, 'udp': 0, 'icmp': 0, 'other': 0, 'malicious': 0}

        self.blacklist = set()
        self.load_blacklist()

        self.create_widgets()
        self.process_queue()

        if not SCAPY_AVAILABLE:
            self.log_message("تحذير: مكتبة scapy غير متوفرة، سيتم استخدام وضع المحاكاة.", "warning")

    def load_blacklist(self):
        if os.path.exists("blacklist.txt"):
            with open("blacklist.txt", 'r', encoding='utf-8') as f:
                for line in f:
                    line = line.strip().lower()
                    if line and not line.startswith('#'):
                        self.blacklist.add(line)
        else:
            self.blacklist = {"123.123.123.123", "eicar.com", "malware.wicar.org"}

    def create_widgets(self):
        # رأس بسيط
        header = ttk.Label(self.root, text="🛡️ Packet Monitor - مراقب الحزم",
                           font=("Arial", 18, "bold"), background="#f0f0f0")
        header.pack(pady=(10, 0))

        self.notebook = ttk.Notebook(self.root)
        self.notebook.pack(fill=tk.BOTH, expand=True, padx=10, pady=10)

        # تبويب مراقبة الحزم
        frame_monitor = ttk.Frame(self.notebook)
        self.notebook.add(frame_monitor, text="مراقبة الحزم")

        control_frame = ttk.Frame(frame_monitor)
        control_frame.pack(fill=tk.X, pady=10, padx=10)

        self.start_btn = tk.Button(control_frame, text="🚀 بدء المراقبة", bg="#27ae60", fg="white",
                                   font=("Arial", 12, "bold"), command=self.toggle_capture)
        self.start_btn.pack(side=tk.LEFT)

        clear_btn = tk.Button(control_frame, text="🗑️ مسح السجلات", bg="#95a5a6", fg="white",
                              font=("Arial", 12), command=self.clear_logs)
        clear_btn.pack(side=tk.LEFT, padx=10)

        save_btn = tk.Button(control_frame, text="💾 حفظ السجلات", bg="#2980b9", fg="white",
                             font=("Arial", 12), command=self.save_logs)
        save_btn.pack(side=tk.LEFT)

        self.status_label = ttk.Label(control_frame, text="الحزم: 0 | التهديدات: 0", font=("Arial", 12))
        self.status_label.pack(side=tk.RIGHT)

        log_frame = ttk.Frame(frame_monitor)
        log_frame.pack(fill=tk.BOTH, expand=True, padx=10, pady=(0, 10))

        tk.Label(log_frame, text="سجل الأحداث:", font=("Arial", 14, "bold")).pack(anchor=tk.W)
        self.log_text = scrolledtext.ScrolledText(log_frame, font=("Consolas", 10), height=25)
        self.log_text.pack(fill=tk.BOTH, expand=True)

        self.log_text.tag_configure("normal", foreground="green")  # أخضر للحزم السليمة
        self.log_text.tag_configure("malicious", foreground="red", font=("Consolas", 10, "bold"))  # أحمر للحزم الضارة
        self.log_text.tag_configure("info", foreground="#007acc")
        self.log_text.tag_configure("warning", foreground="#ffa500")

        # تبويب الإحصائيات
        frame_stats = ttk.Frame(self.notebook)
        self.notebook.add(frame_stats, text="الإحصائيات")

        self.stats_text = tk.Text(frame_stats, font=("Arial", 13), state='disabled', bg="#f9f9f9", wrap=tk.WORD)
        self.stats_text.pack(fill=tk.BOTH, expand=True, padx=10, pady=(10, 5))

        save_stats_btn = tk.Button(frame_stats, text="💾 حفظ الإحصائيات", font=("Arial", 12),
                                   bg="#2980b9", fg="white", command=self.save_stats_to_file)
        save_stats_btn.pack(pady=(0, 10))

    def toggle_capture(self):
        if not self.is_capturing:
            self.is_capturing = True
            self.start_btn.config(text="⏹️ إيقاف المراقبة", bg="#c0392b")
            self.log_message("🚀 بدء مراقبة الشبكة...", "info")
            threading.Thread(target=self.capture_packets, daemon=True).start()
        else:
            self.is_capturing = False
            self.start_btn.config(text="🚀 بدء المراقبة", bg="#27ae60")
            self.log_message("⏹️ تم إيقاف المراقبة", "info")

    def capture_packets(self):
        if SCAPY_AVAILABLE:
            try:
                sniff(prn=self.process_packet, stop_filter=lambda x: not self.is_capturing, store=0)
            except Exception as ex:
                self.log_message(f"خطأ في التقاط الحزم: {ex}, استخدام المحاكاة", "warning")
                self.simulate_packets()
        else:
            self.simulate_packets()

    def simulate_packets(self):
        ips = ["192.168.1.1", "10.0.0.2", "8.8.8.8", "123.123.123.123"]
        protocols = ["TCP", "UDP", "ICMP"]

        while self.is_capturing:
            protocol = random.choice(protocols)
            src = random.choice(ips)
            dst = random.choice(ips)

            is_malicious = src.lower() in self.blacklist or dst.lower() in self.blacklist
            if random.random() < 0.2:
                src = random.choice(list(self.blacklist))
                is_malicious = True

            packet_info = {
                "protocol": protocol,
                "src_ip": src,
                "dst_ip": dst,
                "size": random.randint(64, 1500),
                "malicious": is_malicious
            }
            self.packet_queue.put(packet_info)
            time.sleep(random.uniform(0.3, 1.0))

    def process_packet(self, pkt):
        try:
            if IP in pkt:
                protocol = "OTHER"
                if TCP in pkt:
                    protocol = "TCP"
                elif UDP in pkt:
                    protocol = "UDP"
                elif ICMP in pkt:
                    protocol = "ICMP"

                src = pkt[IP].src
                dst = pkt[IP].dst

                is_malicious = src.lower() in self.blacklist or dst.lower() in self.blacklist

                packet_info = {
                    "protocol": protocol,
                    "src_ip": src,
                    "dst_ip": dst,
                    "size": len(pkt),
                    "malicious": is_malicious
                }
                self.packet_queue.put(packet_info)
        except Exception:
            pass

    def process_queue(self):
        try:
            while True:
                packet_info = self.packet_queue.get_nowait()
                self.display_packet(packet_info)
        except queue.Empty:
            pass
        self.root.after(100, self.process_queue)

    def display_packet(self, pkt):
        self.packet_count += 1
        if pkt["malicious"]:
            self.stats['malicious'] += 1

        proto_lower = pkt["protocol"].lower()
        if proto_lower in self.stats:
            self.stats[proto_lower] += 1
        else:
            self.stats['other'] += 1

        self.update_status()
        self.update_stats_text()

        ts = datetime.now().strftime("%H:%M:%S")
        status = "⚠️ تهديد" if pkt["malicious"] else "✅ آمن"
        tag = "malicious" if pkt["malicious"] else "normal"

        message = f"[{ts}] {pkt['protocol']} {pkt['src_ip']} -> {pkt['dst_ip']} ({pkt['size']} bytes) {status}\n"

        self.log_text.insert(tk.END, message, tag)
        self.log_text.see(tk.END)

        if pkt["malicious"]:
            self.root.bell()
            messagebox.showwarning("تحذير", f"تم اكتشاف تهديد من {pkt['src_ip']}")

    def update_status(self):
        self.status_label.config(
            text=f"الحزم: {self.packet_count} | التهديدات: {self.stats['malicious']} | TCP: {self.stats['tcp']} | UDP: {self.stats['udp']} | ICMP: {self.stats['icmp']}"
        )

    def update_stats_text(self):
        total = sum([self.stats[s] for s in ['tcp', 'udp', 'icmp', 'other']])
        mal = self.stats['malicious']
        mal_p = (mal / total * 100) if total > 0 else 0

        # عرض الإحصائيات وعدد الحزم الخبيثة فقط في الإحصائيات
        text = (
            f"عدد الحزم الكلي: {total}\n"
            f"عدد الحزم الخبيثة: {mal} ({mal_p:.1f}%)\n\n"
            f"تفصيل البروتوكولات:\n"
            f"TCP: {self.stats['tcp']} ({(self.stats['tcp'] / total * 100) if total > 0 else 0:.1f}%)\n"
            f"UDP: {self.stats['udp']} ({(self.stats['udp'] / total * 100) if total > 0 else 0:.1f}%)\n"
            f"ICMP: {self.stats['icmp']} ({(self.stats['icmp'] / total * 100) if total > 0 else 0:.1f}%)\n"
            f"أخرى: {self.stats['other']} ({(self.stats['other'] / total * 100) if total > 0 else 0:.1f}%)\n"
        )

        self.stats_text.config(state='normal')
        self.stats_text.delete(1.0, tk.END)
        self.stats_text.insert(tk.END, text)
        self.stats_text.config(state='disabled')

    def save_stats_to_file(self):
        try:
            filename = filedialog.asksaveasfilename(defaultextension=".txt",
                                                    filetypes=[("Text Files", "*.txt")],
                                                    title="حفظ الإحصائيات")
            if filename:
                with open(filename, 'w', encoding='utf-8') as f:
                    f.write(self.stats_text.get(1.0, tk.END))
                messagebox.showinfo("تم الحفظ", f"تم حفظ الإحصائيات في:\n{filename}")
        except Exception as e:
            messagebox.showerror("خطأ", f"حدث خطأ أثناء حفظ الملف:\n{e}")

    def save_logs(self):
        try:
            filename = filedialog.asksaveasfilename(defaultextension=".txt",
                                                    filetypes=[("Text Files", "*.txt")],
                                                    title="حفظ سجلات الحزم")
            if filename:
                with open(filename, 'w', encoding='utf-8') as f:
                    f.write(self.log_text.get(1.0, tk.END))
                messagebox.showinfo("تم الحفظ", f"تم حفظ السجلات في:\n{filename}")
        except Exception as e:
            messagebox.showerror("خطأ", f"حدث خطأ أثناء حفظ الملف:\n{e}")

    def log_message(self, msg, tag="info"):
        ts = datetime.now().strftime("%H:%M:%S")
        self.log_text.insert(tk.END, f"[{ts}] {msg}\n", tag)
        self.log_text.see(tk.END)

    def clear_logs(self):
        self.log_text.delete(1.0, tk.END)
        self.packet_count = 0
        for k in self.stats:
            self.stats[k] = 0
        self.update_status()
        self.update_stats_text()
        self.log_message("تم مسح السجلات.", "info")


def main():
    root = tk.Tk()
    app = PacketMonitor(root)

    def on_close():
        app.is_capturing = False
        root.destroy()

    root.protocol("WM_DELETE_WINDOW", on_close)
    root.mainloop()


if __name__ == "__main__":
    main()
