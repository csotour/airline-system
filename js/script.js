// 用户数据模拟
const users = {
    'admin': { password: 'admin123', role: 'admin' },
    'agent': { password: 'agent123', role: 'agent' },
    'passenger': { password: 'passenger123', role: 'passenger' }
};

// 航班数据存储
let flights = [
    { id: 1, flightNumber: 'CA123', departure: '北京', arrival: '上海', date: '2023-06-15', time: '08:30', type: 'domestic' },
    { id: 2, flightNumber: 'CA456', departure: '上海', arrival: '广州', date: '2023-06-16', time: '14:45', type: 'domestic' },
    { id: 3, flightNumber: 'CA789', departure: '北京', arrival: '纽约', date: '2023-06-20', time: '10:00', country: '美国', type: 'international' }
];

// 登机牌数据存储
let boardingPasses = [
    { id: 'BP001', passenger: '张三', flight: 'CA123', seat: '12A' },
    { id: 'BP002', passenger: '李四', flight: 'CA456', seat: '25C' }
];

// 行李牌数据存储
let luggageTags = [
    { id: 'LT001', passenger: '张三', weight: 23 },
    { id: 'LT002', passenger: '李四', weight: 18 }
];

// 当前登录用户
let currentUser = null;

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 初始化表单事件监听器
    initEventListeners();
    
    // 初始化航班列表
    renderFlightsTable();
});

// 初始化事件监听器
function initEventListeners() {
    // 登录表单提交
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // 退出登录按钮
    document.getElementById('logout-btn').addEventListener('click', handleLogout);
    
    // 导航链接点击
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavClick);
    });
    
    // 标签页切换
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', handleTabClick);
    });
    
    // 航班管理表单提交
    document.getElementById('domesticFlightForm').addEventListener('submit', handleAddDomesticFlight);
    document.getElementById('internationalFlightForm').addEventListener('submit', handleAddInternationalFlight);
    document.getElementById('modifyFlightDateForm').addEventListener('submit', handleModifyFlightDate);
    
    // 登机牌管理表单提交
    document.getElementById('applyBoardingPassForm').addEventListener('submit', handleApplyBoardingPass);
    document.getElementById('cancelBoardingPassForm').addEventListener('submit', handleCancelBoardingPass);
    document.getElementById('applyLuggageTagForm').addEventListener('submit', handleApplyLuggageTag);
    document.getElementById('transferQueryForm').addEventListener('submit', handleTransferQuery);
    
    // 集成测试表单提交
    document.getElementById('modifySeatForm').addEventListener('submit', handleModifySeat);
    document.getElementById('addTransferInfoForm').addEventListener('submit', handleAddTransferInfo);
}

// 处理登录
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    
    // 验证用户凭据
    if (users[username] && users[username].password === password && users[username].role === role) {
        currentUser = {
            username: username,
            role: role
        };
        
        // 显示主页面
        document.getElementById('login-section').classList.add('hidden');
        document.getElementById('main-section').classList.remove('hidden');
        
        // 更新用户信息显示
        document.getElementById('current-user').textContent = username;
        document.getElementById('current-role').textContent = role;
        
        // 显示成功消息
        showMessage('login-message', '登录成功！', 'success');
    } else {
        showMessage('login-message', '用户名、密码或角色不正确！', 'error');
    }
}

// 处理退出登录
function handleLogout() {
    currentUser = null;
    
    // 显示登录页面
    document.getElementById('login-section').classList.remove('hidden');
    document.getElementById('main-section').classList.add('hidden');
    
    // 清空表单
    document.getElementById('loginForm').reset();
    
    // 清空消息
    document.getElementById('login-message').className = 'message';
    document.getElementById('login-message').textContent = '';
}

// 处理导航点击
function handleNavClick(e) {
    e.preventDefault();
    
    const target = e.target.getAttribute('data-target');
    
    // 更新活动导航链接
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    e.target.classList.add('active');
    
    // 显示对应模块
    document.querySelectorAll('.module').forEach(module => {
        module.classList.add('hidden');
    });
    document.getElementById(target).classList.remove('hidden');
}

// 处理标签页点击
function handleTabClick(e) {
    const tab = e.target.getAttribute('data-tab');
    const parent = e.target.closest('.module');
    
    // 更新活动标签按钮
    parent.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');
    
    // 显示对应标签页
    parent.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('active');
    });
    
    parent.querySelector(`#${tab}`).classList.add('active');
}

// 处理添加国内航班
function handleAddDomesticFlight(e) {
    e.preventDefault();
    
    const flightNumber = document.getElementById('domestic-flight-number').value;
    const departure = document.getElementById('domestic-departure').value;
    const arrival = document.getElementById('domestic-arrival').value;
    const date = document.getElementById('domestic-date').value;
    const time = document.getElementById('domestic-time').value;
    
    // 添加航班到数据存储
    const newFlight = {
        id: flights.length + 1,
        flightNumber: flightNumber,
        departure: departure,
        arrival: arrival,
        date: date,
        time: time,
        type: 'domestic'
    };
    
    flights.push(newFlight);
    
    // 重新渲染航班列表
    renderFlightsTable();
    
    // 显示成功消息
    showMessage('domestic-message', `国内航班 ${flightNumber} 添加成功！`, 'success');
    
    // 重置表单
    document.getElementById('domesticFlightForm').reset();
}

// 处理添加国际航班
function handleAddInternationalFlight(e) {
    e.preventDefault();
    
    const flightNumber = document.getElementById('international-flight-number').value;
    const departure = document.getElementById('international-departure').value;
    const arrival = document.getElementById('international-arrival').value;
    const date = document.getElementById('international-date').value;
    const time = document.getElementById('international-time').value;
    const country = document.getElementById('international-country').value;
    
    // 添加航班到数据存储
    const newFlight = {
        id: flights.length + 1,
        flightNumber: flightNumber,
        departure: departure,
        arrival: arrival,
        date: date,
        time: time,
        country: country,
        type: 'international'
    };
    
    flights.push(newFlight);
    
    // 重新渲染航班列表
    renderFlightsTable();
    
    // 显示成功消息
    showMessage('international-message', `国际航班 ${flightNumber} 添加成功！`, 'success');
    
    // 重置表单
    document.getElementById('internationalFlightForm').reset();
}

// 处理修改航班日期
function handleModifyFlightDate(e) {
    e.preventDefault();
    
    const flightNumber = document.getElementById('modify-flight-number').value;
    const newDate = document.getElementById('new-date').value;
    
    // 查找并更新航班日期
    const flight = flights.find(f => f.flightNumber === flightNumber);
    
    if (flight) {
        flight.date = newDate;
        
        // 重新渲染航班列表
        renderFlightsTable();
        
        // 显示成功消息
        showMessage('modify-date-message', `航班 ${flightNumber} 的日期已修改为 ${newDate}！`, 'success');
    } else {
        // 显示错误消息
        showMessage('modify-date-message', `未找到航班号为 ${flightNumber} 的航班！`, 'error');
    }
    
    // 重置表单
    document.getElementById('modifyFlightDateForm').reset();
}

// 渲染航班列表
function renderFlightsTable() {
    const tbody = document.querySelector('#flights-table tbody');
    tbody.innerHTML = '';
    
    flights.forEach(flight => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${flight.flightNumber}</td>
            <td>${flight.departure}</td>
            <td>${flight.arrival}</td>
            <td>${flight.date}</td>
            <td>${flight.time}</td>
            <td>${flight.type === 'domestic' ? '国内' : '国际'}</td>
        `;
        tbody.appendChild(row);
    });
}

// 处理申请登机牌
function handleApplyBoardingPass(e) {
    e.preventDefault();
    
    const passenger = document.getElementById('boarding-passenger').value;
    const flight = document.getElementById('boarding-flight').value;
    const seat = document.getElementById('boarding-seat').value;
    
    // 生成登机牌ID
    const boardingId = 'BP' + String(boardingPasses.length + 1).padStart(3, '0');
    
    // 添加登机牌到数据存储
    const newBoardingPass = {
        id: boardingId,
        passenger: passenger,
        flight: flight,
        seat: seat
    };
    
    boardingPasses.push(newBoardingPass);
    
    // 显示成功消息
    showMessage('apply-boarding-message', `登机牌申请成功！登机牌编号：${boardingId}`, 'success');
    
    // 重置表单
    document.getElementById('applyBoardingPassForm').reset();
}

// 处理取消登机牌
function handleCancelBoardingPass(e) {
    e.preventDefault();
    
    const boardingId = document.getElementById('cancel-boarding-id').value;
    
    // 查找并移除登机牌
    const index = boardingPasses.findIndex(bp => bp.id === boardingId);
    
    if (index !== -1) {
        boardingPasses.splice(index, 1);
        showMessage('cancel-boarding-message', `登机牌 ${boardingId} 已取消！`, 'success');
    } else {
        showMessage('cancel-boarding-message', `未找到登机牌编号为 ${boardingId} 的登机牌！`, 'error');
    }
    
    // 重置表单
    document.getElementById('cancelBoardingPassForm').reset();
}

// 处理申请行李牌
function handleApplyLuggageTag(e) {
    e.preventDefault();
    
    const passenger = document.getElementById('luggage-passenger').value;
    const weight = document.getElementById('luggage-weight').value;
    
    // 生成行李牌ID
    const luggageId = 'LT' + String(luggageTags.length + 1).padStart(3, '0');
    
    // 添加行李牌到数据存储
    const newLuggageTag = {
        id: luggageId,
        passenger: passenger,
        weight: weight
    };
    
    luggageTags.push(newLuggageTag);
    
    // 显示成功消息
    showMessage('apply-luggage-message', `行李牌申请成功！行李牌编号：${luggageId}`, 'success');
    
    // 重置表单
    document.getElementById('applyLuggageTagForm').reset();
}

// 处理转机查询
function handleTransferQuery(e) {
    e.preventDefault();
    
    const passenger = document.getElementById('transfer-passenger').value;
    const origin = document.getElementById('transfer-origin').value;
    const destination = document.getElementById('transfer-destination').value;
    
    // 模拟转机查询结果
    const result = `
        <h4>转机信息查询结果</h4>
        <p><strong>乘客姓名：</strong>${passenger}</p>
        <p><strong>出发地：</strong>${origin}</p>
        <p><strong>目的地：</strong>${destination}</p>
        <p><strong>转机航班：</strong>CA999</p>
        <p><strong>转机时间：</strong>2023-06-15 15:30</p>
        <p><strong>转机地点：</strong>北京首都国际机场</p>
    `;
    
    document.getElementById('transfer-query-result').innerHTML = result;
    
    // 重置表单
    document.getElementById('transferQueryForm').reset();
}

// 处理修改座位信息
function handleModifySeat(e) {
    e.preventDefault();
    
    const boardingId = document.getElementById('modify-seat-boarding-id').value;
    const newSeat = document.getElementById('new-seat').value;
    
    // 查找并更新座位信息
    const boardingPass = boardingPasses.find(bp => bp.id === boardingId);
    
    if (boardingPass) {
        const oldSeat = boardingPass.seat;
        boardingPass.seat = newSeat;
        showMessage('modify-seat-message', `登机牌 ${boardingId} 的座位信息已从 ${oldSeat} 修改为 ${newSeat}！`, 'success');
    } else {
        showMessage('modify-seat-message', `未找到登机牌编号为 ${boardingId} 的登机牌！`, 'error');
    }
    
    // 重置表单
    document.getElementById('modifySeatForm').reset();
}

// 处理添加转机信息
function handleAddTransferInfo(e) {
    e.preventDefault();
    
    const luggageId = document.getElementById('transfer-luggage-id').value;
    const transferFlight = document.getElementById('transfer-flight').value;
    const transferTime = document.getElementById('transfer-time').value;
    
    // 查找行李牌
    const luggageTag = luggageTags.find(lt => lt.id === luggageId);
    
    if (luggageTag) {
        // 添加转机信息（这里简化处理，实际应用中可能需要更复杂的数据结构）
        showMessage('add-transfer-message', `行李牌 ${luggageId} 的转机信息已添加！转机航班：${transferFlight}，转机时间：${transferTime}`, 'success');
    } else {
        showMessage('add-transfer-message', `未找到行李牌编号为 ${luggageId} 的行李牌！`, 'error');
    }
    
    // 重置表单
    document.getElementById('addTransferInfoForm').reset();
}

// 显示消息
function showMessage(elementId, message, type) {
    const messageElement = document.getElementById(elementId);
    messageElement.textContent = message;
    messageElement.className = 'message ' + type;
    
    // 3秒后自动清除消息
    setTimeout(() => {
        messageElement.className = 'message';
        messageElement.textContent = '';
    }, 3000);
}

// 为Selenium测试提供数据访问接口
window.testData = {
    getFlights: () => flights,
    getBoardingPasses: () => boardingPasses,
    getLuggageTags: () => luggageTags,
    getCurrentUser: () => currentUser
};