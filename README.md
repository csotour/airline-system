# 航空公司管理系统

一个基于HTML、CSS、JavaScript的航空公司管理系统，支持用户认证、权限管理、航班管理、登机牌管理和集成测试等功能。

## 功能特性

- 🔐 用户登录认证系统
- 👥 基于角色的权限控制
- 📱 响应式设计，支持多设备
- 📊 仪表板管理界面
- ✈️ 航班管理（管理员专用）
- 🎫 登机牌管理系统
- 🧪 集成测试功能
- 🔄 实时数据验证

## 快速开始

### 方法1：使用Python服务器（推荐）

1. **确保已安装Python 3.x**
2. **运行启动脚本**：
   ```bash
   # Windows
   python server.py
   # 或双击 start.bat
   
   # Linux/Mac
   python3 server.py
   # 或运行 ./start.sh
   ```
3. **访问系统**：浏览器会自动打开登录页面，或手动访问：
   ```
   http://localhost:3000/pages/login.html
   ```

### 方法2：使用其他HTTP服务器

```bash
# 使用Node.js serve
npx serve . -p 3000

# 使用Python内置服务器
python -m http.server 3000
```

## 登录账号

系统预设了以下测试账号：

| 用户名 | 密码   | 角色     | 权限                                    |
|--------|--------|----------|-----------------------------------------|
| admin  | 123456 | 管理员   | 所有功能（仪表板、航班管理、登机牌、集成测试） |
| user1  | 123456 | 普通用户 | 仪表板、登机牌管理                        |
| user2  | abcdef | 普通用户 | 仪表板、登机牌管理                        |

## 功能模块详解

### 1. 仪表板 (Dashboard)
- 📈 系统统计信息展示
- 🚀 快捷操作入口
- 👤 用户信息显示
- 📊 数据概览

### 2. 航班管理 (Flight Management) - 管理员专用
- ✈️ 国内航班管理
- 🌍 国际航班管理
- ➕ 添加新航班
- ✏️ 修改航班信息
- 🗑️ 删除航班记录

### 3. 登机牌管理 (Boarding Pass Management)
- 🎫 登机牌生成
- 🧳 行李牌管理
- 📝 乘客信息管理
- 🔍 登机牌查询

### 4. 集成测试 (Integration Test) - 管理员专用
- 🔧 修改座位信息测试
- 🔄 添加转机信息测试
- ✅ 数据验证功能
- 🧪 系统功能验证

## 测试用例

### 登机牌座位修改测试
**有效测试登机牌号**：
- BP8001, BP8002, BP8003, BP8004, BP8005

**测试步骤**：
1. 进入"集成测试"页面
2. 选择"修改座位信息"标签
3. 输入登机牌编号：`BP8001`
4. 输入新座位号：`32A`
5. 点击"修改座位信息"
6. 应显示：`登机牌 BP8001 的座位信息已从 15A 修改为 32A！`

### 行李牌转机信息测试
**有效测试行李牌号**：
- LP5001, LP5002, LP5003, LP5004

**测试步骤**：
1. 进入"集成测试"页面
2. 选择"添加转机信息"标签
3. 输入行李牌编号：`LP5001`
4. 输入转机航班号：`CA123`
5. 输入转机时间：`14:30`
6. 点击"添加转机信息"
7. 应显示：`行李牌 LP5001 的转机信息已添加！转机航班：CA123，转机时间：14:30`

### 数据验证规则

#### 座位号格式
- ✅ 正确格式：`32A`, `15B`, `8C`
- ❌ 错误格式：`32Z`, `ABC`, `32`

#### 登机牌号格式
- ✅ 正确格式：`BP8001`, `BP123`
- ❌ 错误格式：`8001`, `ABC123`

#### 行李牌号格式
- ✅ 正确格式：`LP5001`, `LT123`
- ❌ 错误格式：`5001`, `ABC123`

#### 航班号格式
- ✅ 正确格式：`CA123`, `MU456`, `CZ789`
- ❌ 错误格式：`C123`, `ABCD123`, `123`

## 项目结构

```
airline-system/
├── index.html                    # 系统首页
├── server.py                     # Python服务器启动脚本
├── start.bat                     # Windows启动脚本
├── start.sh                      # Linux/Mac启动脚本
├── test.html                     # 系统测试页面
├── test-integration.html         # 集成测试验证页面
├── README.md                     # 项目说明文档
├── css/
│   └── style.css                 # 全局样式文件
├── js/
│   ├── auth-working.js           # 认证系统
│   ├── dashboard.js              # 仪表板功能
│   ├── flight-management.js      # 航班管理功能
│   ├── boarding-pass.js          # 登机牌管理功能
│   └── integration-test.js       # 集成测试功能
└── pages/
    ├── login.html                # 用户登录页面
    ├── dashboard.html            # 系统仪表板
    ├── flight-management.html    # 航班管理页面
    ├── boarding-pass.html        # 登机牌管理页面
    └── integration-test.html     # 集成测试页面
```

## 技术架构

### 前端技术栈
- **HTML5**: 语义化标记
- **CSS3**: 响应式布局、动画效果
- **JavaScript (ES6+)**: 模块化开发、异步处理
- **SessionStorage**: 客户端数据存储

### 后端服务
- **Python HTTP Server**: 轻量级开发服务器
- **自定义请求处理**: 支持CORS、缓存控制

### 安全特性
- 基于角色的访问控制 (RBAC)
- 会话管理
- 输入数据验证
- XSS防护

## 开发指南

### 认证系统
- 使用`sessionStorage`存储用户登录状态
- 支持基于角色的权限控制
- 自动处理未登录用户的访问控制
- 页面级权限验证

### 权限控制
- **管理员(admin)**: 访问所有功能模块
- **普通用户(user)**: 访问仪表板和登机牌管理

### 数据验证
- 客户端实时验证
- 服务端数据格式检查
- 错误信息友好提示

## 故障排除

### 常见问题

#### 1. 端口被占用
```bash
# 解决方案1：修改端口
# 编辑 server.py，将 PORT = 3000 改为其他端口

# 解决方案2：查找并关闭占用进程
netstat -ano | findstr :3000
taskkill /PID <进程ID> /F
```

#### 2. 浏览器缓存问题
```bash
# 解决方案1：强制刷新
Ctrl + F5 或 Ctrl + Shift + R

# 解决方案2：清除缓存
Ctrl + Shift + Delete

# 解决方案3：使用无痕模式
Ctrl + Shift + N
```

#### 3. 权限问题 (Windows)
- 以管理员身份运行命令提示符
- 或使用PowerShell管理员模式

#### 4. Python环境问题
```bash
# 检查Python版本
python --version

# 如果命令不存在，尝试
python3 --version

# 安装Python (如果未安装)
# 访问 https://python.org 下载安装
```

### 调试模式

访问测试页面进行系统验证：
- **系统测试**: http://localhost:3000/test.html
- **集成测试验证**: http://localhost:3000/test-integration.html

## 更新日志

### v1.0.0 (2025-01-15)
- ✅ 完成基础认证系统
- ✅ 实现用户权限控制
- ✅ 添加航班管理功能
- ✅ 完成登机牌管理系统
- ✅ 集成测试功能上线
- ✅ 修复缓存问题
- ✅ 优化用户体验

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 联系方式

如有问题或建议，请通过以下方式联系：
- 📧 Email: [your-email@example.com]
- 🐛 Issues: [GitHub Issues](https://github.com/your-repo/issues)
- 📖 Wiki: [项目Wiki](https://github.com/your-repo/wiki)

---

**感谢使用航空公司管理系统！** ✈️