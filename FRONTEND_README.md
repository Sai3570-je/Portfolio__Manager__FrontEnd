# Glance Portfolio - Vanilla JavaScript Frontend

A complete financial portfolio tracking dashboard built with **Vanilla HTML, CSS, and JavaScript** that integrates directly with the Spring Boot backend.

## 🚀 Features

### Dashboard
- **Real-time Portfolio Metrics**: Total value, investment, gain/loss, holdings count
- **Top Stock Gainers**: Display of best performing stocks
- **Market Movers**: Top gainers and losers
- **Performance Charts**: Line and doughnut charts for visualization
- **Live Market Status**: Shows if market is open/closed

### Portfolio Management
- **View All Assets**: Table with symbol, quantity, prices, and gain/loss
- **Add Position**: Add new stocks to portfolio
- **Delete Position**: Remove stocks from portfolio
- **Real-time Calculations**: Automatic gain/loss calculations

### Trading & Orders
- **Orders Table**: View all trading history
- **Order Status**: Track order execution status
- **Order Details**: Date, price, quantity, and type

### Watchlist
- **Add to Watchlist**: Track favorite stocks
- **Remove from Watchlist**: Manage watched items
- **Quick Access**: Easy access to watched stocks

### Market Data
- **Live Quotes**: Real-time stock prices
- **Bid/Ask Spread**: Current market spreads
- **Volume Information**: Trading volume
- **Change Percentage**: Daily percentage change

### Analytics
- **Asset Allocation**: Doughnut chart showing portfolio composition
- **Performance Tracking**: Line chart showing portfolio growth

### AI Chatbot
- **Investment Advisor**: Ask questions about your portfolio
- **Smart Responses**: Context-aware advice based on your holdings
- **Suggestion Buttons**: Quick access to common queries

### Internationalization
- **Multi-Language**: English, Hindi, Marathi, Telugu
- **Multi-Currency**: USD, INR, AED with real-time conversion
- **Language Selector**: Easy language switching
- **Currency Selector**: Quick currency conversion

## 📋 Prerequisites

- **Backend**: Spring Boot application running on `http://localhost:8080`
- **Browser**: Modern browser with JavaScript enabled
- **Node.js**: For development server (optional)

## 🔧 Setup Instructions

### Option 1: Direct File Access
1. Open `client/public/index.html` in your browser
2. Ensure your Spring Boot backend is running on port 8080
3. The frontend will automatically connect to the backend API

### Option 2: Using Development Server
```bash
cd /home/ubuntu/portfolio_frontend_vanilla

# Install dependencies (if using Node.js)
npm install

# Start development server
npm run dev

# Frontend will be available at http://localhost:3000
```

## 📡 API Endpoints

The frontend connects to the following Spring Boot backend endpoints:

### Instruments
- `GET /api/instruments` - Fetch all instruments
- `GET /api/instruments/by-symbol/{symbol}` - Get instrument by symbol
- `POST /api/instruments` - Create new instrument

### Portfolio
- `GET /api/portfolio/{userId}` - Get portfolio by user ID
- `POST /api/portfolio` - Create new portfolio
- `POST /api/portfolio/asset` - Add asset to portfolio
- `PUT /api/portfolio/asset/{id}` - Update asset
- `DELETE /api/portfolio/asset/{id}` - Delete asset
- `GET /api/portfolio/total-value/{portfolioId}` - Get total portfolio value

### Positions
- `GET /api/positions` - Fetch all positions
- `GET /api/positions/holdings-count` - Get number of holdings
- `GET /api/positions/total-investment` - Get total investment
- `GET /api/positions/total-value` - Get total portfolio value
- `GET /api/positions/total-gain-loss` - Get total gain/loss

### Market Quotes
- `GET /api/market-quotes` - Fetch all market quotes
- `GET /api/market-quotes/instrument/{instrumentId}` - Get quote for instrument

### Orders
- `GET /api/orders` - Fetch all orders
- `POST /api/orders` - Create new order

### Watchlist
- `GET /api/watchlist` - Fetch watchlist
- `POST /api/watchlist` - Add to watchlist
- `DELETE /api/watchlist/{id}` - Remove from watchlist

### Transactions
- `GET /api/transactions` - Fetch all transactions
- `POST /api/transactions` - Create transaction

### Snapshots
- `GET /api/snapshots` - Fetch portfolio snapshots
- `POST /api/snapshots` - Create snapshot

## 🎨 Customization

### Change API Base URL
Edit `client/public/js/api.js`:
```javascript
const BACKEND_URL = 'http://localhost:8080/api';
```

### Add More Languages
Edit `client/public/js/app.js` in the `I18N_DICT` object:
```javascript
const I18N_DICT = {
  en: { /* English translations */ },
  hi: { /* Hindi translations */ },
  // Add more languages here
};
```

### Add More Currencies
Edit `client/public/js/app.js` in the `CURRENCIES` object:
```javascript
const CURRENCIES = {
  USD: { symbol: '$', locale: 'en-US', rateFromUSD: 1 },
  // Add more currencies here
};
```

## 📁 File Structure

```
client/
├── index.html                 # Main HTML file
├── public/
│   ├── index.html            # Served HTML
│   └── js/
│       ├── api.js            # API integration layer
│       └── app.js            # Main application logic
└── src/
    └── (placeholder for React components)
```

## 🔌 Backend Configuration

Ensure your Spring Boot backend has:
1. **CORS Enabled** for `http://localhost:3000` and `http://localhost:5173`
2. **Port 8080** configured
3. **Database** populated with demo data (via DataSeeder)

Example CORS configuration in backend:
```java
config.setAllowedOrigins(Arrays.asList(
    "http://localhost:3000",
    "http://localhost:5173",
    "http://127.0.0.1:3000"
));
```

## 🚀 Running the Application

### Step 1: Start Backend
```bash
cd /path/to/backend
./mvnw spring-boot:run
```

### Step 2: Start Frontend
```bash
# Option A: Direct file access
open client/public/index.html

# Option B: Development server
npm run dev
```

### Step 3: Access the Application
- Direct: `file:///path/to/client/public/index.html`
- Dev Server: `http://localhost:3000`

## 📊 Demo Data

The backend automatically seeds demo data on startup:
- **Instruments**: AAPL, GOOGL, NVDA, TSLA, AMZN, SMCI, PLTR, MSFT
- **Positions**: Sample holdings with prices
- **Orders**: Sample trading history
- **Watchlist**: Sample watched stocks
- **Market Quotes**: Live market data

## 🐛 Troubleshooting

### Issue: "Failed to fetch from backend"
- **Solution**: Ensure backend is running on `http://localhost:8080`
- **Check**: Backend CORS configuration allows frontend origin

### Issue: "No data displayed"
- **Solution**: Check browser console for errors
- **Check**: Backend database has demo data seeded

### Issue: "Charts not rendering"
- **Solution**: Ensure Chart.js is loaded from CDN
- **Check**: Browser console for JavaScript errors

## 📝 Notes

- The frontend is fully compatible with the Spring Boot backend
- All data is fetched from the backend API
- No local data storage (except browser cache)
- Responsive design works on desktop and mobile
- Charts update automatically when data changes

## 🔐 Security

- All API calls use standard HTTP methods (GET, POST, PUT, DELETE)
- CORS is configured for development
- No sensitive data stored in frontend
- Backend handles all authentication and authorization

## 📞 Support

For issues or questions:
1. Check browser console for error messages
2. Verify backend is running and accessible
3. Check network tab in browser DevTools
4. Review backend logs for API errors

---

## Gemini Chatbot API Integration

1. Install dependencies:
   ```bash
   npm install express node-fetch dotenv cors
   ```
2. Start the Gemini chat API server:
   ```bash
   node chat-api.js
   ```
3. Ensure your .env file contains:
   ```env
   GEMINI_API_KEY=your-key-here
   GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent
   ```
4. The frontend chatbot will now use Gemini for responses at `/api/chat/message`.

---

**Version**: 1.0.0  
**Last Updated**: February 5, 2026  
**Built with**: Vanilla JavaScript, HTML5, CSS3
