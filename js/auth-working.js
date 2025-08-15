// 用户数据
const users = {
    'admin': { password: '123456', role: 'admin' },
    'user1': { password: '123456', role: 'user' },
    'user2': { password: 'abcdef', role: 'user' }
};

// 当前登录用户
let currentUser = null;

// 页面权限定义
const pagePermissions = {
    'dashboard.html': ['admin', 'user'],
    'flight-management.html': ['admin'],
    'boarding-pass.html': ['admin', 'user'],
    'integration-test.html': ['admin']
};

// 检查用户是否已登录
function checkAuth() {
    const storedUser = sessionStorage.getItem('currentUser');
    if (storedUser) {
        try {
            currentUser = JSON.parse(storedUser);
            return true;
        } catch (e) {
            console.error('解析用户信息失败:', e);
            sessionStorage.removeItem('currentUser');
            currentUser = null;
        }
    }
    return false;
}

// 初始化登录表单
function initLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
        console.log('登录表单已初始化');
    }
}

// 处理登录
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    console.log('尝试登录:', username);
    
    if (users[username] && users[username].password === password) {
        currentUser = {
            username: username,
            role: users[username].role
        };
        
        // 保存用户信息
        sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
        console.log('登录成功，跳转到仪表板');
        
        // 跳转到仪表板
        window.location.href = 'dashboard.html';
    } else {
        console.log('登录失败');
        showMessage('login-message', '用户名或密码不正确！', 'error');
    }
}

// 初始化主页面
function initMainPage() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
        console.log('退出按钮已初始化');
    }
}

// 处理退出登录
function handleLogout() {
    console.log('用户退出登录');
    currentUser = null;
    sessionStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// 更新用户信息显示
function updateUserInfo() {
    const currentUserElement = document.getElementById('current-user');
    const currentRoleElement = document.getElementById('current-role');
    
    if (currentUserElement && currentRoleElement && currentUser) {
        currentUserElement.textContent = currentUser.username;
        const roleNames = {
            'admin': '管理员',
            'user': '普通用户'
        };
        currentRoleElement.textContent = roleNames[currentUser.role] || currentUser.role;
        console.log('用户信息已更新');
    }
}

// 显示消息
function showMessage(elementId, message, type) {
    const messageElement = document.getElementById(elementId);
    if (messageElement) {
        messageElement.textContent = message;
        messageElement.className = 'message ' + type;
        
        setTimeout(() => {
            messageElement.className = 'message';
            messageElement.textContent = '';
        }, 3000);
    }
}

// 页面跳转函数
function navigateToPage(page) {
    if (pagePermissions[page] && !pagePermissions[page].includes(currentUser.role)) {
        alert('您没有权限访问此页面');
        return;
    }
    window.location.href = page;
}

// 页面初始化
function initPage() {
    const currentPath = window.location.pathname;
    const isLoginPage = currentPath.includes('login.html');
    const isLoggedIn = checkAuth();
    
    console.log('页面初始化 - 路径:', currentPath);
    console.log('是否登录页面:', isLoginPage);
    console.log('是否已登录:', isLoggedIn);
    
    if (isLoginPage) {
        // 登录页面 - 只初始化表单，不做重定向
        initLoginForm();
        
        // 如果已登录，显示提示但不自动跳转
        if (isLoggedIn) {
            const messageDiv = document.getElementById('login-message');
            if (messageDiv) {
                messageDiv.innerHTML = `
                    <p>您已登录为: ${currentUser.username}</p>
                    <button onclick="window.location.href='dashboard.html'">前往仪表板</button>
                    <button onclick="logout()">退出登录</button>
                `;
                messageDiv.className = 'message success';
            }
        }
    } else {
        // 其他页面 - 检查认证
        if (!isLoggedIn) {
            // 显示未登录提示，不自动跳转
            document.body.innerHTML = `
                <div class="container">
                    <div class="section" style="text-align: center; padding: 50px;">
                        <h1>需要登录</h1>
                        <p>您需要登录才能访问此页面</p>
                        <button onclick="window.location.href='login.html'">前往登录</button>
                    </div>
                </div>
            `;
            return;
        }
        
        // 检查权限
        const currentPage = currentPath.split('/').pop();
        if (pagePermissions[currentPage] && !pagePermissions[currentPage].includes(currentUser.role)) {
            document.body.innerHTML = `
                <div class="container">
                    <div class="section" style="text-align: center; padding: 50px;">
                        <h1>权限不足</h1>
                        <p>您没有权限访问此页面</p>
                        <button onclick="window.location.href='dashboard.html'">返回仪表板</button>
                    </div>
                </div>
            `;
            return;
        }
        
        // 权限检查通过，初始化页面
        initMainPage();
        updateUserInfo();
    }
}

// 退出登录函数（全局）
function logout() {
    currentUser = null;
    sessionStorage.removeItem('currentUser');
    window.location.reload();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initPage);

// 测试接口
window.testAuth = {
    getCurrentUser: () => currentUser,
    getUsers: () => users,
    clearAuth: () => {
        currentUser = null;
        sessionStorage.removeItem('currentUser');
    },
    login: (username, password) => {
        if (users[username] && users[username].password === password) {
            currentUser = { username, role: users[username].role };
            sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
            return true;
        }
        return false;
    },
    logout: logout
};