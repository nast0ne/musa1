from flask import Blueprint, jsonify, request
from flask_socketio import SocketIO, emit
import threading
import time
import queue
from datetime import datetime
import random
import os
import json

try:
    from scapy.all import sniff, IP, TCP, UDP, ICMP
    SCAPY_AVAILABLE = True
except ImportError:
    SCAPY_AVAILABLE = False

packet_monitor_bp = Blueprint('packet_monitor', __name__)

class PacketMonitorService:
    def __init__(self, socketio=None):
        self.socketio = socketio
        self.is_capturing = False
        self.packet_queue = queue.Queue()
        self.packet_count = 0
        self.stats = {'tcp': 0, 'udp': 0, 'icmp': 0, 'other': 0, 'malicious': 0}
        self.packets_log = []
        self.blacklist = set()
        self.load_blacklist()

    def load_blacklist(self):
        blacklist_path = os.path.join(os.path.dirname(__file__), '..', 'static', 'blacklist.txt')
        if os.path.exists(blacklist_path):
            with open(blacklist_path, 'r', encoding='utf-8') as f:
                for line in f:
                    line = line.strip().lower()
                    if line and not line.startswith('#'):
                        self.blacklist.add(line)
        else:
            self.blacklist = {"123.123.123.123", "eicar.com", "malware.wicar.org"}

    def start_capture(self):
        if not self.is_capturing:
            self.is_capturing = True
            threading.Thread(target=self.capture_packets, daemon=True).start()
            threading.Thread(target=self.process_queue, daemon=True).start()
            return True
        return False

    def stop_capture(self):
        self.is_capturing = False
        return True

    def capture_packets(self):
        if SCAPY_AVAILABLE:
            try:
                sniff(prn=self.process_packet, stop_filter=lambda x: not self.is_capturing, store=0)
            except Exception as ex:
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
                "malicious": is_malicious,
                "timestamp": datetime.now().strftime("%H:%M:%S")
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
                    "malicious": is_malicious,
                    "timestamp": datetime.now().strftime("%H:%M:%S")
                }
                self.packet_queue.put(packet_info)
        except Exception:
            pass

    def process_queue(self):
        while self.is_capturing:
            try:
                packet_info = self.packet_queue.get(timeout=1)
                self.handle_packet(packet_info)
            except queue.Empty:
                continue

    def handle_packet(self, pkt):
        self.packet_count += 1
        if pkt["malicious"]:
            self.stats['malicious'] += 1

        proto_lower = pkt["protocol"].lower()
        if proto_lower in self.stats:
            self.stats[proto_lower] += 1
        else:
            self.stats['other'] += 1

        # إضافة الحزمة إلى السجل
        self.packets_log.append(pkt)
        
        # الاحتفاظ بآخر 1000 حزمة فقط
        if len(self.packets_log) > 1000:
            self.packets_log.pop(0)

        # إرسال البيانات عبر WebSocket
        if self.socketio:
            self.socketio.emit('packet_update', {
                'packet': pkt,
                'stats': self.get_stats(),
                'packet_count': self.packet_count
            })

    def get_stats(self):
        total = sum([self.stats[s] for s in ['tcp', 'udp', 'icmp', 'other']])
        mal = self.stats['malicious']
        mal_p = (mal / total * 100) if total > 0 else 0

        return {
            'total': total,
            'malicious': mal,
            'malicious_percentage': round(mal_p, 1),
            'tcp': self.stats['tcp'],
            'udp': self.stats['udp'],
            'icmp': self.stats['icmp'],
            'other': self.stats['other']
        }

    def clear_logs(self):
        self.packets_log = []
        self.packet_count = 0
        for k in self.stats:
            self.stats[k] = 0

    def get_logs(self):
        return self.packets_log

# إنشاء مثيل من الخدمة
monitor_service = PacketMonitorService()

@packet_monitor_bp.route('/start', methods=['POST'])
def start_monitoring():
    if monitor_service.start_capture():
        return jsonify({'status': 'success', 'message': 'تم بدء المراقبة'})
    else:
        return jsonify({'status': 'error', 'message': 'المراقبة قيد التشغيل بالفعل'})

@packet_monitor_bp.route('/stop', methods=['POST'])
def stop_monitoring():
    monitor_service.stop_capture()
    return jsonify({'status': 'success', 'message': 'تم إيقاف المراقبة'})

@packet_monitor_bp.route('/stats', methods=['GET'])
def get_stats():
    return jsonify(monitor_service.get_stats())

@packet_monitor_bp.route('/logs', methods=['GET'])
def get_logs():
    return jsonify({
        'logs': monitor_service.get_logs(),
        'packet_count': monitor_service.packet_count
    })

@packet_monitor_bp.route('/clear', methods=['POST'])
def clear_logs():
    monitor_service.clear_logs()
    return jsonify({'status': 'success', 'message': 'تم مسح السجلات'})

@packet_monitor_bp.route('/status', methods=['GET'])
def get_status():
    return jsonify({
        'is_capturing': monitor_service.is_capturing,
        'packet_count': monitor_service.packet_count,
        'scapy_available': SCAPY_AVAILABLE
    })

def init_socketio(socketio):
    monitor_service.socketio = socketio

