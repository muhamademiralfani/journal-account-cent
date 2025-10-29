# Trading Journal Webapp - Project Outline

## File Structure

```
/mnt/okcomputer/output/
├── index.html              # Main dashboard with trading overview
├── journal.html            # Trading journal entry and management
├── analytics.html          # Performance analytics and statistics
├── calculator.html         # Position size calculator for cent accounts
├── main.js                 # Core JavaScript functionality
├── resources/              # Assets folder
│   ├── hero-trading.jpg    # Hero image for financial theme
│   ├── chart-bg.jpg        # Background image for charts
│   └── user-avatar.jpg     # User profile image
└── README.md              # Project documentation
```

## Page Breakdown

### 1. index.html - Trading Dashboard
**Purpose**: Main landing page with trading overview and quick actions
**Content**:
- Navigation bar with all page links
- Hero section with trading statistics summary
- Recent trades widget
- Account balance and performance metrics
- Quick trade entry form
- Risk management alerts
- Interactive performance chart

**Key Features**:
- Real-time account balance display
- Win rate and profit factor calculations
- Recent trade history preview
- Quick lot calculator widget

### 2. journal.html - Trading Journal Management
**Purpose**: Complete trade entry, editing, and management system
**Content**:
- Comprehensive trade entry form
- Trade history table with filtering
- Trade editing and deletion capabilities
- Risk/reward calculator integration
- Trade notes and screenshots
- Export/import functionality

**Key Features**:
- Date/time picker for trade entries
- Currency pair dropdown with search
- Position size calculator integration
- Trade outcome tracking (win/loss/breakeven)
- Photo upload for trade screenshots
- Advanced filtering and sorting

### 3. analytics.html - Performance Analytics
**Purpose**: Detailed trading performance analysis and statistics
**Content**:
- Performance metrics dashboard
- Interactive charts and graphs
- Trade distribution analysis
- Risk analysis reports
- Monthly/yearly performance breakdown
- Strategy performance comparison

**Key Features**:
- ECharts.js data visualization
- Win rate, profit factor, drawdown metrics
- Equity curve visualization
- Risk of ruin calculations
- Performance by currency pair
- Time-based performance analysis

### 4. calculator.html - Position Size Calculator
**Purpose**: Advanced lot size calculator for cent accounts
**Content**:
- Account balance input
- Risk percentage selector
- Stop loss distance calculator
- Currency pair selection
- Lot size calculation results
- Risk amount display
- Multiple calculation methods

**Key Features**:
- Cent account specific calculations
- Real-time calculation updates
- Risk visualization
- Multiple lot types (standard, mini, micro, nano)
- Pip value calculations
- Risk/reward ratio suggestions

## Technical Implementation

### JavaScript Modules (main.js)
1. **Data Management**
   - LocalStorage for data persistence
   - Trade CRUD operations
   - Data export/import functions
   - Data validation and sanitization

2. **Calculation Engine**
   - Position size calculations for cent accounts
   - Performance metrics calculations
   - Risk management formulas
   - Statistical analysis functions

3. **UI Components**
   - Dynamic form generation
   - Chart rendering with ECharts.js
   - Interactive data tables
   - Modal dialogs and notifications

4. **Visualization**
   - Performance charts with ECharts.js
   - Real-time data updates
   - Interactive chart features
   - Responsive chart design

### Libraries Integration
- **Anime.js**: Smooth animations and transitions
- **ECharts.js**: Professional data visualization
- **Typed.js**: Dynamic text effects
- **Splitting.js**: Text animation effects
- **Tailwind CSS**: Responsive styling framework

### Data Structure
```javascript
// Trade Entry Object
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
  notes: "Breakout strategy",
  screenshot: "base64-image-data"
}
```

### Key Calculations
1. **Position Size for Cent Accounts**:
   ```
   Lot Size = (Account Risk $) / (Stop Loss in Pips × Pip Value)
   Where Pip Value for cent accounts: $0.10 per micro lot
   ```

2. **Performance Metrics**:
   - Win Rate = (Winning Trades / Total Trades) × 100
   - Profit Factor = Gross Profit / Gross Loss
   - Maximum Drawdown = (Peak Equity - Trough Equity) / Peak Equity × 100
   - Sharpe Ratio = (Return - Risk-Free Rate) / Volatility

3. **Risk Management**:
   - Risk per trade = Account Balance × Risk Percentage
   - Risk of Ruin calculation
   - Position sizing based on volatility

## User Experience Flow
1. **Dashboard Entry**: User sees overview and can quickly add trades
2. **Journal Management**: Detailed trade entry and history management
3. **Analytics Review**: Performance analysis and strategy optimization
4. **Calculator Tool**: Position sizing for new trades
5. **Data Export**: Backup and sharing capabilities

## Responsive Design
- Mobile-first approach with touch-friendly interfaces
- Tablet optimization for chart viewing
- Desktop layout with side-by-side panels
- Progressive enhancement for advanced features