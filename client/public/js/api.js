/**
 * Portfolio API Service
 * Handles all CRUD operations for portfolio management
 * Connects to Spring Boot backend at localhost:8080
 */

// Backend API base URL (Spring Boot server)
const BACKEND_URL = 'http://localhost:8080/api';
const DEFAULT_USER_ID = 1;

// ============================================
// 📊 INSTRUMENTS API
// ============================================

async function fetchInstruments() {
  try {
    console.log('📡 Fetching instruments from:', `${BACKEND_URL}/instruments`);
    const response = await fetch(`${BACKEND_URL}/instruments`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.log('✅ Instruments fetched:', data);
    return data;
  } catch (error) {
    console.error('❌ fetchInstruments error:', error);
    return [];
  }
}

async function fetchInstrumentBySymbol(symbol) {
  try {
    console.log('📡 Fetching instrument by symbol:', symbol);
    const response = await fetch(`${BACKEND_URL}/instruments/by-symbol/${symbol}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ fetchInstrumentBySymbol error:', error);
    return null;
  }
}

async function createInstrument(data) {
  try {
    console.log('📡 Creating instrument:', data);
    const response = await fetch(`${BACKEND_URL}/instruments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ createInstrument error:', error);
    throw error;
  }
}

// ============================================
// 💼 PORTFOLIO API
// ============================================

async function fetchPortfolio(userId = DEFAULT_USER_ID) {
  try {
    console.log('📡 Fetching portfolio for user:', userId);
    const response = await fetch(`${BACKEND_URL}/portfolio/${userId}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.log('✅ Portfolio fetched:', data);
    return data;
  } catch (error) {
    console.error('❌ fetchPortfolio error:', error);
    return null;
  }
}

async function createPortfolio(data) {
  try {
    console.log('📡 Creating portfolio:', data);
    const response = await fetch(`${BACKEND_URL}/portfolio`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ createPortfolio error:', error);
    throw error;
  }
}

async function addAssetToPortfolio(assetData) {
  try {
    console.log('📡 Adding asset to portfolio:', assetData);
    const response = await fetch(`${BACKEND_URL}/portfolio/asset`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(assetData)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ addAssetToPortfolio error:', error);
    throw error;
  }
}

async function updateAsset(id, updateData) {
  try {
    console.log('📡 Updating asset:', id, updateData);
    const response = await fetch(`${BACKEND_URL}/portfolio/asset/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updateData)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ updateAsset error:', error);
    throw error;
  }
}

async function deleteAsset(id) {
  try {
    console.log('📡 Deleting asset:', id);
    const response = await fetch(`${BACKEND_URL}/portfolio/asset/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok && response.status !== 204) throw new Error(`HTTP ${response.status}`);
    console.log('✅ Asset deleted');
    return true;
  } catch (error) {
    console.error('❌ deleteAsset error:', error);
    throw error;
  }
}

async function getPortfolioTotalValue(portfolioId = 1) {
  try {
    console.log('📡 Fetching portfolio total value:', portfolioId);
    const response = await fetch(`${BACKEND_URL}/portfolio/total-value/${portfolioId}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ getPortfolioTotalValue error:', error);
    return 0;
  }
}

// ============================================
// 📈 POSITIONS API
// ============================================

async function fetchPositions() {
  try {
    console.log('📡 Fetching positions');
    const response = await fetch(`${BACKEND_URL}/positions`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.log('✅ Positions fetched:', data);
    return data;
  } catch (error) {
    console.error('❌ fetchPositions error:', error);
    return [];
  }
}

async function getHoldingsCount() {
  try {
    const response = await fetch(`${BACKEND_URL}/positions/holdings-count`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ getHoldingsCount error:', error);
    return 0;
  }
}

async function getTotalInvestment() {
  try {
    const response = await fetch(`${BACKEND_URL}/positions/total-investment`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ getTotalInvestment error:', error);
    return 0;
  }
}

async function getTotalPortfolioValue() {
  try {
    const response = await fetch(`${BACKEND_URL}/positions/total-value`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ getTotalPortfolioValue error:', error);
    return 0;
  }
}

async function getTotalGainLoss() {
  try {
    const response = await fetch(`${BACKEND_URL}/positions/total-gain-loss`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ getTotalGainLoss error:', error);
    return 0;
  }
}

// ============================================
// 📊 MARKET QUOTES API
// ============================================

async function fetchMarketQuotes() {
  try {
    console.log('📡 Fetching market quotes');
    const response = await fetch(`${BACKEND_URL}/market-quotes`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.log('✅ Market quotes fetched:', data);
    return data;
  } catch (error) {
    console.error('❌ fetchMarketQuotes error:', error);
    return [];
  }
}

async function fetchMarketQuoteByInstrument(instrumentId) {
  try {
    const response = await fetch(`${BACKEND_URL}/market-quotes/instrument/${instrumentId}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ fetchMarketQuoteByInstrument error:', error);
    return null;
  }
}

// ============================================
// 📋 ORDERS API
// ============================================

async function fetchOrders() {
  try {
    console.log('📡 Fetching orders');
    const response = await fetch(`${BACKEND_URL}/orders`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.log('✅ Orders fetched:', data);
    return data;
  } catch (error) {
    console.error('❌ fetchOrders error:', error);
    return [];
  }
}

async function createOrder(orderData) {
  try {
    console.log('📡 Creating order:', orderData);
    const response = await fetch(`${BACKEND_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ createOrder error:', error);
    throw error;
  }
}

// ============================================
// ⭐ WATCHLIST API
// ============================================

async function fetchWatchlist() {
  try {
    console.log('📡 Fetching watchlist');
    const response = await fetch(`${BACKEND_URL}/watchlist`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.log('✅ Watchlist fetched:', data);
    return data;
  } catch (error) {
    console.error('❌ fetchWatchlist error:', error);
    return [];
  }
}

async function addToWatchlist(instrumentId) {
  try {
    console.log('📡 Adding to watchlist:', instrumentId);
    const response = await fetch(`${BACKEND_URL}/watchlist`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ instrumentId })
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ addToWatchlist error:', error);
    throw error;
  }
}

async function removeFromWatchlist(watchlistItemId) {
  try {
    console.log('📡 Removing from watchlist:', watchlistItemId);
    const response = await fetch(`${BACKEND_URL}/watchlist/${watchlistItemId}`, {
      method: 'DELETE'
    });
    if (!response.ok && response.status !== 204) throw new Error(`HTTP ${response.status}`);
    console.log('✅ Removed from watchlist');
    return true;
  } catch (error) {
    console.error('❌ removeFromWatchlist error:', error);
    throw error;
  }
}

// ============================================
// 📊 TRANSACTIONS API
// ============================================

async function fetchTransactions() {
  try {
    console.log('📡 Fetching transactions');
    const response = await fetch(`${BACKEND_URL}/transactions`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.log('✅ Transactions fetched:', data);
    return data;
  } catch (error) {
    console.error('❌ fetchTransactions error:', error);
    return [];
  }
}

async function createTransaction(transactionData) {
  try {
    console.log('📡 Creating transaction:', transactionData);
    const response = await fetch(`${BACKEND_URL}/transactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(transactionData)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ createTransaction error:', error);
    throw error;
  }
}

// ============================================
// 📸 SNAPSHOTS API
// ============================================

async function fetchSnapshots() {
  try {
    console.log('📡 Fetching snapshots');
    const response = await fetch(`${BACKEND_URL}/snapshots`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.log('✅ Snapshots fetched:', data);
    return data;
  } catch (error) {
    console.error('❌ fetchSnapshots error:', error);
    return [];
  }
}

async function createSnapshot(snapshotData) {
  try {
    console.log('📡 Creating snapshot:', snapshotData);
    const response = await fetch(`${BACKEND_URL}/snapshots`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(snapshotData)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('❌ createSnapshot error:', error);
    throw error;
  }
}
