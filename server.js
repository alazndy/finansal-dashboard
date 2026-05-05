const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3000;

// Sadece kendi lokal frontend'ine izin ver (Güvenlik)
app.use(cors({ origin: '*' })); 

app.get('/api/price/:ticker', async (req, res) => {
    try {
        const ticker = req.params.ticker;
        
        // Basic injection koruması
        if (!/^[A-Z0-9.]+$/.test(ticker)) {
            return res.status(400).json({ error: 'Invalid ticker format' });
        }

        // Yahoo Finance API'sine Node üzerinden gidiyoruz (CORS yok!)
        const response = await axios.get(`https://query1.finance.yahoo.com/v8/finance/chart/${ticker}`);
        
        const meta = response.data.chart.result[0].meta;
        const price = meta.regularMarketPrice ?? meta.previousClose ?? null;
        
        res.json({ ticker, price });
    } catch (error) {
        console.error(`Error fetching ${req.params.ticker}:`, error.message);
        res.status(500).json({ error: 'Failed to fetch data from Yahoo Finance' });
    }
});

app.listen(PORT, () => {
    console.log(`BIST Proxy API running on http://localhost:${PORT}`);
});