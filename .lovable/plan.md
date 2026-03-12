

# Vibecoin Dashboard Page

## What We Found

**Vibe Arcade project**: Accessible at [the-vibe-arcade](/projects/82f5e80f-8c1e-4070-b4c9-6a025260fabc) in your workspace. We can reference it but the Vibecoin page will live in this project.

**GeckoTerminal pool identified**: VIBE/WETH on Uniswap V3 (Base chain)
- Pool address: `0xb5372a56c5a5002e711991eef3b917c9a99cc110`
- Token address: `0x90ef83cd9c1a3ce7fd52a85db66ecc8218d469b8`
- Network: `base`

## Plan

### 1. Revamp `/coin` page into a live Vibecoin dashboard

Replace the current whitepaper-only page with a dashboard-first layout:

**Hero section** -- Vibecoin logo, live price, market cap, 24h change, and a "Trade" button linking to the Uniswap pool or GeckoTerminal page.

**Embedded price chart** -- GeckoTerminal offers an embeddable iframe chart widget:
```
https://www.geckoterminal.com/base/pools/0xb5372a56c5a5002e711991eef3b917c9a99cc110?embed=1&info=0&swaps=0
```
This gives us a real, interactive candlestick chart without building one from scratch. Styled to blend with the dark theme.

**Live stats cards** -- Fetched from GeckoTerminal's free API (`/api/v2/networks/base/pools/{address}`):
- Current price (USD)
- Market cap / FDV
- 24h volume
- 24h transactions (buys/sells)
- Liquidity (reserve in USD)
- Price change percentages (5m, 1h, 6h, 24h)

Data fetched via a Supabase Edge Function (to avoid CORS issues) and cached with React Query.

**Quick links row** -- Buttons for: GeckoTerminal, Uniswap Trade, Basescan contract, and the Vibe Arcade.

**Whitepaper section** -- The existing whitepaper content moves below the dashboard as a collapsible "About Vibecoin" section, keeping it accessible but secondary.

### 2. Edge Function for GeckoTerminal proxy

Create `supabase/functions/vibecoin-data/index.ts` that:
- Fetches pool data from `https://api.geckoterminal.com/api/v2/networks/base/pools/0xb5372a56c5a5002e711991eef3b917c9a99cc110`
- Returns parsed price, market cap, volume, transactions, price changes
- No API key needed (GeckoTerminal's public API is free)

### 3. Page structure

```text
┌─────────────────────────────────┐
│  Vibecoin Logo + Live Price     │
│  $0.0000XX  ▲ +X.XX% (24h)     │
│  Market Cap: $XXK               │
│  [Trade] [GeckoTerminal] [Scan] │
├─────────────────────────────────┤
│                                 │
│  GeckoTerminal Embed Chart      │
│  (iframe, interactive)          │
│                                 │
├─────────────────────────────────┤
│  Stats Cards Grid               │
│  Volume | Txns | Liquidity      │
├─────────────────────────────────┤
│  ▼ About Vibecoin (Whitepaper)  │
│  (collapsible sections)         │
└─────────────────────────────────┘
```

### Files to create/edit
- **Create** `supabase/functions/vibecoin-data/index.ts` -- API proxy
- **Edit** `src/pages/Coin.tsx` -- Full revamp with dashboard + embedded chart + whitepaper accordion

