# 航空公司管理系统

一个基于HTML、CSS、JavaScript的航空公司管理系统，支持用户认证、权限管理等功能。

## 功能特性

- 用户登录认证
- 基于角色的权限控制
- 响应式设计
- 仪表板管理界面
- 航班管理（管理员）
- 登机牌管理
- 集成测试功能

## 快速开始

### 方法1：使用Python服务器（推荐）

1. 确保已安装Python 3.x
2. 运行启动脚本：
   ```bash
   # Windows
   python server.py
   # 或双击 start.bat
   
   # Linux/Mac
   python3 server.py
   # 或运行 ./start.sh
   ```
3. 浏览器会自动打开登录页面，或手动访问：http://localhost:3000/pages/login.html

### 方法2：使用其他HTTP服务器

```bash
# 使用Node.js serve
npx serve . -p 3000

# 使用Python内置服务器
python -m http.server 3000
```

## 登录账号

系统预设了以下测试账号：

| 用户名 | 密码   | 角色     | 权限                           |
|--------|--------|----------|--------------------------------|
| admin  | 123456 | 管理员   | 所有功能                       |
| user1  | 123456 | 普通用户 | 仪表板、登机牌管理             |
| user2  | abcdef | 普通用户 | 仪表板、登机牌管理             |

## 项目结构

```
airline-system/
├── index.html              # 首页
├── server.py              # Python服务器启动脚本
├── start.bat              # Windows启动脚本
├── start.sh               # Linux/Mac启动脚本
├── README.md              # 项目说明
├── css/
│   └── style.css          # 样式文件
├── js/
│   ├── auth.js            # 认证系统
│   └── dashboard.js       # 仪表板功能
└── pages/
    ├── login.html         # 登录页面
    ├── dashboard.html     # 仪表板
    ├── flight-management.html    # 航班管理
    ├── boarding-pass.html        # 登机牌管理
    └── integration-test.html     # 集成测试
```

## 开发说明

### 认证系统

- 使用sessionStorage存储用户登录状态
- 支持基于角色的权限控制
- 自动处理未登录用户的访问控制

### 权限控制

- **管理员(admin)**: 可访问所有功能
- **普通用户(user)**: 可访问仪表板和登机牌管理

### 技术栈

- 前端：HTML5 + CSS3 + JavaScript (ES6+)
- 服务器：Python内置HTTP服务器
- 存储：浏览器sessionStorage

## 故障排除

### 端口被占用
如果3000端口被占用，可以修改`server.py`中的`PORT`变量。

### 浏览器缓存问题
如果遇到页面不更新的问题，请清除浏览器缓存或使用无痕模式。

### 权限问题
如果在Windows上遇到权限问题，请以管理员身份运行命令提示符。

## 许可证

MIT License