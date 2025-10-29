# Trading Journal Webapp - Interaction Design

## Core Functionality

### 1. Trading Entry System
- **Add New Trade**: Form with fields for Date/Time, Pair, Position (Buy/Sell), Entry Price, Stop Loss, Take Profit, Lot Size, Risk/Reward ratio
- **Trade Management**: Edit existing trades, delete trades, mark as win/loss/breakeven
- **Bulk Operations**: Import/export trading data in CSV format

### 2. Cent Account Calculator
- **Lot Size Calculator**: Input risk percentage, account balance, stop loss distance to calculate optimal lot size
- **Position Sizing**: Automatic calculation based on risk tolerance (0.01%, 0.1%, 1%, etc.)
- **Risk Management**: Visual representation of risk per trade and total portfolio risk

### 3. Analytics Dashboard
- **Performance Metrics**: Win rate, profit factor, average win/loss, maximum drawdown
- **Account Growth**: Visual chart showing account balance progression over time
- **Trade Statistics**: Total trades, winning trades, losing trades, breakeven trades
- **Risk Analysis**: Risk of ruin calculation, maximum consecutive losses

### 4. Interactive Data Visualization
- **Performance Charts**: Line charts for equity curve, bar charts for monthly performance
- **Trade Distribution**: Pie charts for win/loss ratio, pair performance analysis
- **Risk Heatmap**: Visual representation of risk exposure across different pairs

## User Interaction Flow

### Primary User Journey
1. **Dashboard Overview**: User sees account balance, recent trades, and key metrics at a glance
2. **Add New Trade**: Click "Add Trade" button → Fill form → Calculator suggests lot size → Save trade
3. **Review Performance**: Navigate to analytics tab → View charts and statistics → Export reports
4. **Risk Management**: Use calculator to plan next trade → Check risk exposure → Adjust position size

### Interactive Components
- **Real-time Calculator**: Updates lot size as user types risk parameters
- **Filterable Trade History**: Filter by date range, pair, win/loss status
- **Drag-to-Edit Charts**: Interactive charts where users can zoom and pan
- **Notification System**: Alerts for risk limits, performance milestones

## Multi-turn Interaction Loops

### Trade Planning Workflow
1. User selects trading pair and direction
2. System calculates suggested lot size based on risk tolerance
3. User enters actual trade parameters
4. System validates risk parameters and warns if exceeding limits
5. Trade is saved and analytics update automatically

### Performance Analysis Loop
1. User views performance dashboard
2. Identifies patterns or issues in trading
3. Adjusts risk parameters or trading strategy
4. System tracks changes and shows impact on performance
5. User can compare different time periods or strategies

## Data Persistence
- All trading data stored in browser localStorage
- Export functionality to backup data as JSON/CSV
- Import functionality to restore previous data
- Auto-save every 30 seconds during data entry