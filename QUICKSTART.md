# Quick Start Guide - Glance Portfolio

## 🎯 Get Started in 3 Steps

### Step 1: Start Your Backend
```bash
cd /path/to/Portfolio_Manager_backend-Sai
./mvnw spring-boot:run
```
Backend will run on: `http://localhost:8080`

### Step 2: Open the Frontend
```bash
# Option A: Direct browser access
open /home/ubuntu/portfolio_frontend_vanilla/client/public/index.html

# Option B: Using development server
cd /home/ubuntu/portfolio_frontend_vanilla
npm run dev
```
Frontend will run on: `http://localhost:3000` (if using dev server)

### Step 3: Start Using!
1. Navigate to Dashboard to see your portfolio overview
2. Click "My Portfolio" to view your assets
3. Use "+ Add Position" to add new stocks
4. Check "Market Data" for live quotes
5. Chat with the AI advisor using the chatbot

## 📊 Key Features to Try

### Dashboard
- View total portfolio value
- See top stock gainers
- Check market status
- View performance charts

### Portfolio Management
- Add new positions
- View all holdings
- Delete positions
- See real-time gain/loss

### Market Data
- Browse live stock quotes
- Check bid/ask spreads
- See trading volumes
- Track price changes

### Watchlist
- Add stocks to watch
- Remove from watchlist
- Quick access to favorites

### Orders
- View trading history
- Check order status
- See execution details

### AI Chatbot
- Ask investment questions
- Get portfolio advice
- Receive market insights

### Multi-Language & Currency
- Switch languages: EN, HI, MR, TE
- Convert currencies: USD, INR, AED
- Real-time conversion rates

## 🔌 API Integration

The frontend automatically connects to your backend:
- All data loads from Spring Boot API
- Real-time updates
- Full CRUD operations
- No local data storage

## 📱 Responsive Design

Works on:
- Desktop browsers
- Tablets
- Mobile devices
- All modern browsers

## 🛠️ Customization

### Change Backend URL
Edit `client/public/js/api.js`:
```javascript
const BACKEND_URL = 'http://your-backend-url:8080/api';
```

### Add More Stocks
The backend seeds demo data automatically:
- AAPL, GOOGL, NVDA, TSLA, AMZN, SMCI, PLTR, MSFT

### Customize Colors
Edit `client/index.html` CSS section to change:
- Sidebar colors
- Card backgrounds
- Button colors
- Text colors

## 🐛 Common Issues

### "Failed to fetch from backend"
→ Make sure backend is running on port 8080

### "No data showing"
→ Check browser console for errors (F12)

### "CORS error"
→ Backend CORS config needs to allow frontend origin

## 📞 Need Help?

1. Check browser console: F12 → Console tab
2. Check backend logs: Look for errors in terminal
3. Verify backend is running: http://localhost:8080
4. Check network requests: F12 → Network tab

## ✅ Checklist

- [ ] Backend running on port 8080
- [ ] Frontend HTML file accessible
- [ ] Browser console shows no errors
- [ ] Dashboard displays portfolio data
- [ ] Can add/delete positions
- [ ] Charts render correctly
- [ ] Chatbot responds to messages
- [ ] Language/currency switching works

---

**You're all set! Enjoy managing your portfolio! 🚀**
