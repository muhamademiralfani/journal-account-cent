# Trading Journal Pro

A comprehensive web-based trading journal application with advanced analytics, position sizing calculator, and performance tracking specifically designed for forex traders using cent accounts.

## Features

### 🎯 Core Functionality
- **Complete Trade Management**: Add, edit, delete, and track all your trades
- **Cent Account Support**: Specialized calculations for cent account trading
- **Real-time Analytics**: Live performance metrics and statistics
- **Data Persistence**: Local storage for all your trading data
- **Export/Import**: Backup and restore your trading journal

### 📊 Analytics Dashboard
- **Performance Metrics**: Win rate, profit factor, Sharpe ratio, expectancy
- **Advanced Charts**: Equity curve, monthly performance, trade distribution
- **Risk Analysis**: Drawdown analysis, risk of ruin calculations
- **Pair Performance**: Performance breakdown by currency pairs
- **Time-based Analysis**: Filter by month, quarter, or year

### 🧮 Position Size Calculator
- **Cent Account Calculations**: Accurate lot sizing for cent accounts
- **Risk Management**: Calculate position size based on risk percentage
- **Real-time Updates**: Instant calculations as you type
- **Multiple Lot Types**: Standard, mini, micro, and nano lots
- **Risk Visualization**: Visual representation of risk levels

### 📈 Data Visualization
- **Interactive Charts**: ECharts.js powered visualizations
- **Performance Tracking**: Equity curve and growth analysis
- **Trade Statistics**: Comprehensive trade distribution charts
- **Risk Heatmaps**: Visual risk exposure analysis

### 🎨 Modern Design
- **Professional UI**: Clean, modern financial dashboard aesthetic
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Smooth Animations**: Anime.js powered transitions and effects
- **Glass Morphism**: Modern frosted glass design elements

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Tailwind CSS
- **Charts**: ECharts.js
- **Animations**: Anime.js
- **Typography**: Typed.js, Splitting.js
- **Storage**: Browser LocalStorage
- **Fonts**: Inter, JetBrains Mono, Playfair Display

## File Structure

```
/
├── index.html              # Main dashboard
├── journal.html            # Trade journal management
├── analytics.html          # Performance analytics
├── calculator.html         # Position size calculator
├── main.js                 # Core JavaScript functionality
├── resources/              # Assets folder
│   ├── hero-trading.jpg    # Hero image
│   ├── chart-bg.jpg        # Chart background
│   └── user-avatar.jpg     # User avatar
├── design.md              # Design specifications
├── interaction.md         # Interaction design
├── outline.md             # Project outline
└── README.md              # This file
```

## Key Calculations

### Position Size Formula
```
Position Size = Risk Amount ÷ (Stop Loss in Pips × Pip Value)
Where:
- Risk Amount = Account Balance × Risk Percentage
- Pip Value depends on account type and currency pair
```

### Performance Metrics
- **Win Rate**: (Winning Trades / Total Trades) × 100
- **Profit Factor**: Gross Profit / Gross Loss
- **Sharpe Ratio**: (Return - Risk-Free Rate) / Volatility
- **Expectancy**: (Win Rate × Avg Win) - (Loss Rate × Avg Loss)
- **Maximum Drawdown**: Largest peak-to-trough decline

### Cent Account Pip Values
- **Standard Lot (1.0)**: $10.00 per pip
- **Mini Lot (0.1)**: $1.00 per pip
- **Micro Lot (0.01)**: $0.10 per pip
- **Nano Lot (0.001)**: $0.01 per pip

## Risk Management Guidelines

### Conservative (0.5-1% Risk)
- New traders
- Low risk tolerance
- Learning phase
- Small accounts (<$1,000)

### Moderate (1-2% Risk)
- Experienced traders
- Medium risk tolerance
- Proven strategy
- Medium accounts ($1,000-$10,000)

### Aggressive (2-3% Risk)
- Expert traders
- High risk tolerance
- High confidence setups
- Large accounts (>$10,000)

## Installation & Usage

1. **Download**: Clone or download all files to a local directory
2. **Serve**: Open `index.html` in a web browser or serve via HTTP server
3. **Start Trading**: Begin adding trades and analyzing performance
4. **Backup**: Regularly export your data for backup

### Local Development
```bash
# Using Python HTTP server
python -m http.server 8000

# Using Node.js http-server
npx http-server

# Using PHP built-in server
php -S localhost:8000
```

## Browser Compatibility

- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

## Data Structure

### Trade Entry
```javascript
{
  id: "unique-id",
  date: "2025-01-15T10:30:00Z",
  pair: "EURUSD",
  position: "BUY",
  entryPrice: 1.0850,
  stopLoss: 1.0820,
  takeProfit: 1.0890,
  lotSize: 0.10,
  riskReward: 1.33,
  outcome: "WIN",
  profitLoss: 120.50,
  notes: "Breakout strategy"
}
```

## Best Practices

1. **Consistency**: Record every trade without exception
2. **Detail**: Include market conditions, emotions, and rationale
3. **Regular Review**: Analyze performance weekly/monthly
4. **Risk Management**: Never risk more than 5% per trade
5. **Data Backup**: Export data regularly for safety

## Performance Tips

- Use wider stops for volatile pairs
- Adjust position size based on market conditions
- Review metrics regularly to identify patterns
- Stick to your trading plan and avoid emotional decisions

## Troubleshooting

### Common Issues
1. **Data not saving**: Check browser localStorage settings
2. **Charts not loading**: Ensure internet connection for CDN resources
3. **Calculations incorrect**: Verify account type and pair selection

### Browser Requirements
- JavaScript must be enabled
- LocalStorage support required
- Modern browser with ES6+ support

## Future Enhancements

- [ ] Multi-language support
- [ ] Cloud synchronization
- [ ] Advanced chart patterns
- [ ] Social trading features
- [ ] Mobile app version
- [ ] API integration with brokers

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit issues and enhancement requests.

## Support

For support and questions, please refer to the documentation or create an issue in the project repository.

---

**Trading Journal Pro** - Professional trading analytics and risk management for serious traders.