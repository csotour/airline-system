#!/usr/bin/env python3
"""
航空公司管理系统 - 本地开发服务器
使用Python内置的HTTP服务器启动项目
"""

import http.server
import socketserver
import webbrowser
import os
import sys
from pathlib import Path
from urllib.parse import urlparse

# 配置
PORT = 3000
HOST = 'localhost'

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """自定义HTTP请求处理器"""
    
    def do_GET(self):
        """处理GET请求"""
        # 解析URL
        parsed_path = urlparse(self.path)
        path = parsed_path.path
        
        # 如果访问根目录，重定向到登录页面
        if path == '/':
            self.send_response(302)
            self.send_header('Location', '/pages/login.html')
            self.end_headers()
            return
        
        # 如果访问的是没有扩展名的页面路径，添加.html
        if path.endswith('/pages/login') or path.endswith('/pages/dashboard'):
            self.send_response(302)
            self.send_header('Location', path + '.html')
            self.end_headers()
            return
        
        # 其他请求使用默认处理
        super().do_GET()
    
    def end_headers(self):
        # 添加CORS头部，避免跨域问题
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        # 强制禁用缓存，确保开发时能看到最新内容
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', 'Thu, 01 Jan 1970 00:00:00 GMT')
        # 添加ETag防止缓存
        import time
        self.send_header('ETag', f'"{int(time.time())}"')
        super().end_headers()
    
    def log_message(self, format, *args):
        """自定义日志格式"""
        print(f"[{self.log_date_time_string()}] {format % args}")

def main():
    """启动服务器"""
    # 确保在项目根目录
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    # 检查必要文件是否存在
    required_files = [
        'pages/login.html',
        'pages/dashboard.html',
        'js/auth-working.js',
        'css/style.css'
    ]
    
    missing_files = []
    for file_path in required_files:
        if not Path(file_path).exists():
            missing_files.append(file_path)
    
    if missing_files:
        print("错误: 以下必要文件缺失:")
        for file_path in missing_files:
            print(f"  - {file_path}")
        sys.exit(1)
    
    print("=" * 50)
    print("航空公司管理系统 - 开发服务器")
    print("=" * 50)
    print(f"服务器地址: http://{HOST}:{PORT}")
    print(f"项目目录: {script_dir}")
    print("-" * 50)
    print("可用页面:")
    print(f"  首页: http://{HOST}:{PORT}/")
    print(f"  登录: http://{HOST}:{PORT}/pages/login.html")
    print(f"  仪表板: http://{HOST}:{PORT}/pages/dashboard.html")
    print("-" * 50)
    print("按 Ctrl+C 停止服务器")
    print("=" * 50)
    
    try:
        # 创建服务器
        with socketserver.TCPServer((HOST, PORT), CustomHTTPRequestHandler) as httpd:
            print(f"服务器已启动在 http://{HOST}:{PORT}")
            
            # 自动打开浏览器
            try:
                webbrowser.open(f'http://{HOST}:{PORT}/pages/login.html')
                print("已自动打开浏览器到登录页面")
            except Exception as e:
                print(f"无法自动打开浏览器: {e}")
                print(f"请手动访问: http://{HOST}:{PORT}/pages/login.html")
            
            # 启动服务器
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n服务器已停止")
        sys.exit(0)
    except OSError as e:
        if e.errno == 48 or "Address already in use" in str(e):
            print(f"错误: 端口 {PORT} 已被占用")
            print("请尝试以下解决方案:")
            print("1. 关闭占用端口的程序")
            print("2. 修改 server.py 中的 PORT 变量")
            print("3. 等待几秒后重试")
        else:
            print(f"启动服务器时出错: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"未知错误: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()