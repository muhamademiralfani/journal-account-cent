// Trading Journal Webapp - Core JavaScript Functionality
// Author: AI Assistant
// Version: 1.0.0

class TradingJournal {
    constructor() {
        this.trades = this.loadTrades();
        this.settings = this.loadSettings();
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateUI();
        this.initCharts();
    }

    // Data Management
    loadTrades() {
        const stored = localStorage.getItem('tradingJournal_trades');
        return stored ? JSON.parse(stored) : [];
    }

    saveTrades() {
        localStorage.setItem('tradingJournal_trades', JSON.stringify(this.trades));
    }

    loadSettings() {
        const stored = localStorage.getItem('tradingJournal_settings');
        return stored ? JSON.parse(stored) : {
            accountBalance: 10000,
            riskPercentage: 2,
            baseCurrency: 'USD',
            centAccount: true
        };
    }

    saveSettings() {
        localStorage.setItem('tradingJournal_settings', JSON.stringify(this.settings));
    }

    // Trade CRUD Operations
    addTrade(tradeData) {
        const trade = {
            id: this.generateId(),
            ...tradeData,
            date: new Date().toISOString(),
            profitLoss: this.calculateProfitLoss(tradeData),
            outcome: this.determineOutcome(tradeData)
        };
        
        this.trades.push(trade);
        this.saveTrades();
        this.updateUI();
        return trade;
    }

    updateTrade(id, updates) {
        const index = this.trades.findIndex(t => t.id === id);
        if (index !== -1) {
            this.trades[index] = { ...this.trades[index], ...updates };
            this.saveTrades();
            this.updateUI();
        }
    }

    deleteTrade(id) {
        this.trades = this.trades.filter(t => t.id !== id);
        this.saveTrades();
        this.updateUI();
    }

    // Calculations
    calculatePositionSize(accountBalance, riskPercentage, stopLossPips, pair = 'EURUSD') {
        const riskAmount = accountBalance * (riskPercentage / 100);
        const pipValue = this.getPipValue(pair, this.settings.centAccount);
        const lotSize = riskAmount / (stopLossPips * pipValue);
        
        return {
            lotSize: Math.round(lotSize * 100) / 100,
            riskAmount: Math.round(riskAmount * 100) / 100,
            pipValue: pipValue
        };
    }

    getPipValue(pair, isCentAccount = true) {
        // For cent accounts, pip values are 1/100th of standard accounts
        const basePipValue = 10; // Standard lot pip value
        return isCentAccount ? basePipValue / 100 : basePipValue;
    }

    calculateProfitLoss(trade) {
        if (!trade.exitPrice || !trade.entryPrice) return 0;
        
        const priceDiff = trade.position === 'BUY' 
            ? trade.exitPrice - trade.entryPrice
            : trade.entryPrice - trade.exitPrice;
        
        const pips = priceDiff * 10000; // For most pairs
        const pipValue = this.getPipValue(trade.pair, this.settings.centAccount);
        
        return pips * trade.lotSize * pipValue;
    }

    determineOutcome(trade) {
        if (!trade.exitPrice) return 'OPEN';
        const pl = this.calculateProfitLoss(trade);
        
        if (pl > 0) return 'WIN';
        if (pl < 0) return 'LOSS';
        return 'BREAKEVEN';
    }

    // Performance Metrics
    calculateMetrics() {
        const totalTrades = this.trades.length;
        const winningTrades = this.trades.filter(t => t.outcome === 'WIN').length;
        const losingTrades = this.trades.filter(t => t.outcome === 'LOSS').length;
        const breakevenTrades = this.trades.filter(t => t.outcome === 'BREAKEVEN').length;
        
        const winRate = totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0;
        
        const grossProfit = this.trades
            .filter(t => t.outcome === 'WIN')
            .reduce((sum, t) => sum + Math.abs(t.profitLoss), 0);
        
        const grossLoss = this.trades
            .filter(t => t.outcome === 'LOSS')
            .reduce((sum, t) => sum + Math.abs(t.profitLoss), 0);
        
        const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : 0;
        const totalProfit = grossProfit - grossLoss;
        
        return {
            totalTrades,
            winningTrades,
            losingTrades,
            breakevenTrades,
            winRate: Math.round(winRate * 100) / 100,
            profitFactor: Math.round(profitFactor * 100) / 100,
            grossProfit: Math.round(grossProfit * 100) / 100,
            grossLoss: Math.round(grossLoss * 100) / 100,
            totalProfit: Math.round(totalProfit * 100) / 100
        };
    }

    calculateDrawdown() {
        let peak = this.settings.accountBalance;
        let maxDrawdown = 0;
        let currentEquity = this.settings.accountBalance;
        
        const sortedTrades = [...this.trades].sort((a, b) => new Date(a.date) - new Date(b.date));
        
        sortedTrades.forEach(trade => {
            if (trade.outcome !== 'OPEN') {
                currentEquity += trade.profitLoss;
                if (currentEquity > peak) {
                    peak = currentEquity;
                }
                
                const drawdown = ((peak - currentEquity) / peak) * 100;
                if (drawdown > maxDrawdown) {
                    maxDrawdown = drawdown;
                }
            }
        });
        
        return Math.round(maxDrawdown * 100) / 100;
    }

    // UI Updates
    updateUI() {
        this.updateMetrics();
        this.updateTradeHistory();
        this.updateCharts();
    }

    updateMetrics() {
        const metrics = this.calculateMetrics();
        const maxDrawdown = this.calculateDrawdown();
        
        // Update metric displays
        const elements = {
            totalTrades: document.getElementById('total-trades'),
            winRate: document.getElementById('win-rate'),
            profitFactor: document.getElementById('profit-factor'),
            totalProfit: document.getElementById('total-profit'),
            maxDrawdown: document.getElementById('max-drawdown')
        };
        
        if (elements.totalTrades) elements.totalTrades.textContent = metrics.totalTrades;
        if (elements.winRate) elements.winRate.textContent = `${metrics.winRate}%`;
        if (elements.profitFactor) elements.profitFactor.textContent = metrics.profitFactor;
        if (elements.totalProfit) elements.totalProfit.textContent = `$${metrics.totalProfit}`;
        if (elements.maxDrawdown) elements.maxDrawdown.textContent = `${maxDrawdown}%`;
    }

    updateTradeHistory() {
        const container = document.getElementById('trade-history');
        if (!container) return;
        
        const recentTrades = this.trades.slice(-10).reverse();
        
        container.innerHTML = recentTrades.map(trade => `
            <div class="trade-entry bg-white rounded-lg p-4 mb-3 shadow-sm border-l-4 ${
                trade.outcome === 'WIN' ? 'border-green-500' : 
                trade.outcome === 'LOSS' ? 'border-red-500' : 
                'border-gray-500'
            }">
                <div class="flex justify-between items-start">
                    <div>
                        <h4 class="font-semibold text-gray-800">${trade.pair}</h4>
                        <p class="text-sm text-gray-600">${trade.position} - ${trade.lotSize} lots</p>
                        <p class="text-xs text-gray-500">${new Date(trade.date).toLocaleDateString()}</p>
                    </div>
                    <div class="text-right">
                        <p class="font-mono font-semibold ${
                            trade.outcome === 'WIN' ? 'text-green-600' : 
                            trade.outcome === 'LOSS' ? 'text-red-600' : 
                            'text-gray-600'
                        }">${trade.outcome === 'WIN' ? '+' : ''}$${trade.profitLoss}</p>
                        <p class="text-xs text-gray-500">${trade.outcome}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Chart Initialization
    initCharts() {
        this.initEquityCurve();
        this.initPerformanceChart();
    }

    initEquityCurve() {
        const chartElement = document.getElementById('equity-curve');
        if (!chartElement) return;

        const chart = echarts.init(chartElement);
        
        // Generate equity curve data
        const equityData = this.generateEquityCurve();
        
        const option = {
            title: {
                text: 'Equity Curve',
                textStyle: { color: '#1a2332', fontSize: 16 }
            },
            tooltip: {
                trigger: 'axis',
                formatter: '{b}<br/>Equity: ${c}'
            },
            xAxis: {
                type: 'category',
                data: equityData.dates,
                axisLabel: { color: '#64748b' }
            },
            yAxis: {
                type: 'value',
                axisLabel: { 
                    color: '#64748b',
                    formatter: '${value}'
                }
            },
            series: [{
                data: equityData.equity,
                type: 'line',
                smooth: true,
                lineStyle: { color: '#d4af37', width: 3 },
                areaStyle: { 
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(212, 175, 55, 0.3)' },
                            { offset: 1, color: 'rgba(212, 175, 55, 0.1)' }
                        ]
                    }
                }
            }],
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            }
        };
        
        chart.setOption(option);
    }

    generateEquityCurve() {
        const sortedTrades = [...this.trades]
            .filter(t => t.outcome !== 'OPEN')
            .sort((a, b) => new Date(a.date) - new Date(b.date));
        
        let currentEquity = this.settings.accountBalance;
        const data = { dates: [], equity: [] };
        
        data.dates.push(new Date().toLocaleDateString());
        data.equity.push(currentEquity);
        
        sortedTrades.forEach(trade => {
            currentEquity += trade.profitLoss;
            data.dates.push(new Date(trade.date).toLocaleDateString());
            data.equity.push(Math.round(currentEquity * 100) / 100);
        });
        
        return data;
    }

    initPerformanceChart() {
        const chartElement = document.getElementById('performance-chart');
        if (!chartElement) return;

        const chart = echarts.init(chartElement);
        const metrics = this.calculateMetrics();
        
        const option = {
            title: {
                text: 'Trade Distribution',
                textStyle: { color: '#1a2332', fontSize: 16 }
            },
            tooltip: {
                trigger: 'item',
                formatter: '{a} <br/>{b}: {c} ({d}%)'
            },
            series: [{
                name: 'Trades',
                type: 'pie',
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                label: {
                    show: false,
                    position: 'center'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: '18',
                        fontWeight: 'bold'
                    }
                },
                labelLine: {
                    show: false
                },
                data: [
                    { value: metrics.winningTrades, name: 'Winning Trades', itemStyle: { color: '#10b981' } },
                    { value: metrics.losingTrades, name: 'Losing Trades', itemStyle: { color: '#ef4444' } },
                    { value: metrics.breakevenTrades, name: 'Breakeven Trades', itemStyle: { color: '#64748b' } }
                ]
            }]
        };
        
        chart.setOption(option);
    }

    // Event Handlers
    bindEvents() {
        // Trade form submission
        const tradeForm = document.getElementById('trade-form');
        if (tradeForm) {
            tradeForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleTradeSubmission(e.target);
            });
        }

        // Settings form
        const settingsForm = document.getElementById('settings-form');
        if (settingsForm) {
            settingsForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSettingsUpdate(e.target);
            });
        }

        // Calculator inputs
        const calcInputs = document.querySelectorAll('.calculator-input');
        calcInputs.forEach(input => {
            input.addEventListener('input', () => this.updateCalculator());
        });
    }

    handleTradeSubmission(form) {
        const formData = new FormData(form);
        const tradeData = {
            pair: formData.get('pair'),
            position: formData.get('position'),
            entryPrice: parseFloat(formData.get('entryPrice')),
            stopLoss: parseFloat(formData.get('stopLoss')),
            takeProfit: parseFloat(formData.get('takeProfit')),
            lotSize: parseFloat(formData.get('lotSize')),
            notes: formData.get('notes')
        };
        
        this.addTrade(tradeData);
        form.reset();
        this.showNotification('Trade added successfully!', 'success');
    }

    handleSettingsUpdate(form) {
        const formData = new FormData(form);
        this.settings = {
            accountBalance: parseFloat(formData.get('accountBalance')),
            riskPercentage: parseFloat(formData.get('riskPercentage')),
            baseCurrency: formData.get('baseCurrency'),
            centAccount: formData.get('centAccount') === 'on'
        };
        
        this.saveSettings();
        this.showNotification('Settings updated successfully!', 'success');
    }

    updateCalculator() {
        const accountBalance = parseFloat(document.getElementById('calc-balance')?.value) || this.settings.accountBalance;
        const riskPercentage = parseFloat(document.getElementById('calc-risk')?.value) || this.settings.riskPercentage;
        const stopLossPips = parseFloat(document.getElementById('calc-sl')?.value) || 30;
        const pair = document.getElementById('calc-pair')?.value || 'EURUSD';
        
        const result = this.calculatePositionSize(accountBalance, riskPercentage, stopLossPips, pair);
        
        // Update calculator display
        const resultElements = {
            lotSize: document.getElementById('calc-result-lot'),
            riskAmount: document.getElementById('calc-result-risk'),
            pipValue: document.getElementById('calc-result-pip')
        };
        
        if (resultElements.lotSize) resultElements.lotSize.textContent = result.lotSize;
        if (resultElements.riskAmount) resultElements.riskAmount.textContent = `$${result.riskAmount}`;
        if (resultElements.pipValue) resultElements.pipValue.textContent = `$${result.pipValue}`;
    }

    // Utility Functions
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
            type === 'success' ? 'bg-green-500 text-white' :
            type === 'error' ? 'bg-red-500 text-white' :
            'bg-blue-500 text-white'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Export/Import Functions
    exportData() {
        const data = {
            trades: this.trades,
            settings: this.settings,
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `trading-journal-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }

    importData(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                if (data.trades && data.settings) {
                    this.trades = data.trades;
                    this.settings = data.settings;
                    this.saveTrades();
                    this.saveSettings();
                    this.updateUI();
                    this.showNotification('Data imported successfully!', 'success');
                } else {
                    throw new Error('Invalid file format');
                }
            } catch (error) {
                this.showNotification('Error importing data: ' + error.message, 'error');
            }
        };
        reader.readAsText(file);
    }
}

// Initialize the trading journal when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.tradingJournal = new TradingJournal();
});

// Animation utilities
function animateValue(element, start, end, duration) {
    const startTime = performance.now();
    const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = start + (end - start) * progress;
        
        element.textContent = Math.round(current);
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    };
    requestAnimationFrame(animate);
}

// Smooth scrolling for navigation
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}