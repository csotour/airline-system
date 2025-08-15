// 仪表板数据
let flights = [
    { id: 1, flightNumber: 'CA123', departure: '北京', arrival: '上海', date: '2023-06-15', time: '08:30', type: 'domestic' },
    { id: 2, flightNumber: 'CA456', departure: '上海', arrival: '广州', date: '2023-06-16', time: '14:45', type: 'domestic' },
    { id: 3, flightNumber: 'CA789', departure: '北京', arrival: '纽约', date: '2023-06-20', time: '10:00', country: '美国', type: 'international' }
];

let boardingPasses = [
    { id: 'BP001', passenger: '张三', flight: 'CA123', seat: '12A' },
    { id: 'BP002', passenger: '李四', flight: 'CA456', seat: '25C' }
];

let luggageTags = [
    { id: 'LT001', passenger: '张三', weight: 23 },
    { id: 'LT002', passenger: '李四', weight: 18 }
];

// 初始化仪表板
document.addEventListener('DOMContentLoaded', function() {
    // 更新统计信息
    updateStats();
});

// 更新统计信息
function updateStats() {
    document.getElementById('flight-count').textContent = flights.length;
    document.getElementById('boarding-count').textContent = boardingPasses.length;
    document.getElementById('luggage-count').textContent = luggageTags.length;
}

// 为测试提供访问接口
window.testDashboard = {
    getFlights: () => flights,
    getBoardingPasses: () => boardingPasses,
    getLuggageTags: () => luggageTags
};