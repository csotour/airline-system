// 登机牌数据存储
let boardingPasses = [
    { id: 'BP001', passenger: '张三', flight: 'CA123', seat: '12A' },
    { id: 'BP002', passenger: '李四', flight: 'CA456', seat: '25C' },
    // 预置测试用例中的登机牌号
    { id: 'BP8001', passenger: '测试用户1', flight: 'TEST01', seat: '10A' },
    { id: 'BP8002', passenger: '测试用户2', flight: 'TEST02', seat: '11B' },
    { id: 'BP8003', passenger: '测试用户3', flight: 'TEST03', seat: '12C' },
    { id: 'BP8004', passenger: '测试用户4', flight: 'TEST04', seat: '13D' },
    { id: 'BP8005', passenger: '测试用户5', flight: 'TEST05', seat: '14E' }
];

// 行李牌数据存储
let luggageTags = [
    { id: 'LT001', passenger: '张三', weight: 23 },
    { id: 'LT002', passenger: '李四', weight: 18 },
    // 预置测试用例中的行李牌号
    { id: 'LP5001', passenger: '测试用户1', weight: 25 },
    { id: 'LP5002', passenger: '测试用户2', weight: 30 },
    { id: 'LP5003', passenger: '测试用户3', weight: 20 },
    { id: 'LP5004', passenger: '测试用户4', weight: 35 }
];

// 初始化登机牌管理页面
document.addEventListener('DOMContentLoaded', function() {
    // 初始化事件监听器
    initEventListeners();
    
    // 更新统计信息
    updateBoardingStats();
});

// 初始化事件监听器
function initEventListeners() {
    // 标签页切换
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', handleTabClick);
    });
    
    // 登机牌管理表单提交
    document.getElementById('applyBoardingPassForm').addEventListener('submit', handleApplyBoardingPass);
    document.getElementById('cancelBoardingPassForm').addEventListener('submit', handleCancelBoardingPass);
    document.getElementById('applyLuggageTagForm').addEventListener('submit', handleApplyLuggageTag);
    document.getElementById('transferQueryForm').addEventListener('submit', handleTransferQuery);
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
    
    // 更新统计信息
    updateBoardingStats();
    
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
        updateBoardingStats();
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
    
    // 更新统计信息
    updateBoardingStats();
    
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

// 更新登机牌统计信息
function updateBoardingStats() {
    // 更新全局统计信息
    if (window.testDashboard) {
        window.testDashboard.getBoardingPasses = () => boardingPasses;
        window.testDashboard.getLuggageTags = () => luggageTags;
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
window.testBoarding = {
    getBoardingPasses: () => boardingPasses,
    getLuggageTags: () => luggageTags,
    applyBoardingPass: (passenger, flight, seat) => {
        const boardingId = 'BP' + String(boardingPasses.length + 1).padStart(3, '0');
        const newBoardingPass = { id: boardingId, passenger, flight, seat };
        boardingPasses.push(newBoardingPass);
        updateBoardingStats();
        return boardingId;
    },
    cancelBoardingPass: (boardingId) => {
        const index = boardingPasses.findIndex(bp => bp.id === boardingId);
        if (index !== -1) {
            boardingPasses.splice(index, 1);
            updateBoardingStats();
            return true;
        }
        return false;
    },
    applyLuggageTag: (passenger, weight) => {
        const luggageId = 'LT' + String(luggageTags.length + 1).padStart(3, '0');
        const newLuggageTag = { id: luggageId, passenger, weight };
        luggageTags.push(newLuggageTag);
        updateBoardingStats();
        return luggageId;
    }
};