# ChartX Analytics examples

Run these examples on a server with a private CHARTX_KEY environment variable. Never paste a key into source code or a browser app. Each accepted calculation uses one free beta request. No broker or live price feed is involved.

[Create a key](https://chartx.live/developers/analytics/) · [Reference](https://chartx.live/developers/analytics/docs) · [Status](https://chartx.live/developers/analytics/status)

## Python 3.9+ or Node 20+

Install the client of your choice. Both scripts use the same synthetic candles. Run from this folder with the matching scope enabled.

```sh
python3 -m pip install https://chartx.live/developers/analytics/chartx_analytics-0.3.0-py3-none-any.whl
python3 example.py indicators/batch
python3 example.py backtest/walk-forward
```

```sh
npm install https://chartx.live/developers/analytics/chartx-analytics-0.3.0.tgz
node example.mjs indicators/timeframes
node example.mjs risk/portfolio
```

Other choices include screener, backtest and backtest/optimize. Enable the first path segment as a scope. The backtest grid ranks only the supplied SMA pairs. Walk-forward fits on preceding bars and starts each test window flat. Synthetic results do not predict returns.

## curl

With the performance scope enabled, run this in a private shell.

```sh
curl -sS https://chartx.live/developers/analytics/v1/analytics/performance -H "Authorization: Bearer $CHARTX_KEY" -H "Content-Type: application/json" -d '{"returns":[0.01,-0.02,0.015]}'
```
