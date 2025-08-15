// 航班数据存储
let flights = [
    { id: 1, flightNumber: 'CA123', departure: '北京', arrival: '上海', date: '2023-06-15', time: '08:30', type: 'domestic' },
    { id: 2, flightNumber: 'CA456', departure: '上海', arrival: '广州', date: '2023-06-16', time: '14:45', type: 'domestic' },
    { id: 3, flightNumber: 'CA789', departure: '北京', arrival: '纽约', date: '2023-06-20', time: '10:00', country: '美国', type: 'international' }
];

// 初始化航班管理页面
document.addEventListener('DOMContentLoaded', function() {
    // 初始化事件监听器
    initEventListeners();
    
    // 初始化航班列表
    renderFlightsTable();
    
    // 更新统计信息
    updateFlightStats();
});

// 初始化事件监听器
function initEventListeners() {
    // 标签页切换
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', handleTabClick);
    });
    
    // 航班管理表单提交
    document.getElementById('domesticFlightForm').addEventListener('submit', handleAddDomesticFlight);
    document.getElementById('internationalFlightForm').addEventListener('submit', handleAddInternationalFlight);
    document.getElementById('modifyFlightDateForm').addEventListener('submit', handleModifyFlightDate);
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
    
    // 检查航班号是否已存在
    if (flights.some(f => f.flightNumber === flightNumber)) {
        showMessage('domestic-message', `航班号 ${flightNumber} 已存在！`, 'error');
        return;
    }
    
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
    
    // 更新统计信息
    updateFlightStats();
    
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
    
    // 检查航班号是否已存在
    if (flights.some(f => f.flightNumber === flightNumber)) {
        showMessage('international-message', `航班号 ${flightNumber} 已存在！`, 'error');
        return;
    }
    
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
    
    // 更新统计信息
    updateFlightStats();
    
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
    if (!tbody) return;
    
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

// 更新航班统计信息
function updateFlightStats() {
    // 这里可以更新全局统计信息
    if (window.testDashboard) {
        window.testDashboard.getFlights = () => flights;
    }
}

// 显示消息
function showMessage(elementId, message, type) {
    const messageElement = document.getElementById(elementId);
    if (messageElement) {
        messageElement.textContent = message;
        messageElement.className = 'message ' + type;
        
        // 3秒后自动清除消息
        setTimeout(() => {
            messageElement.className = 'message';
            messageElement.textContent = '';
        }, 3000);
    }
}

// 为测试提供访问接口
window.testFlights = {
    getFlights: () => flights,
    addFlight: (flight) => {
        flights.push(flight);
        renderFlightsTable();
    },
    modifyFlightDate: (flightNumber, newDate) => {
        const flight = flights.find(f => f.flightNumber === flightNumber);
        if (flight) {
            flight.date = newDate;
            renderFlightsTable();
            return true;
        }
        return false;
    }
};