"use client";

import { useEffect, useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────
interface StockData {
  symbol: string;
  price: number;
  change: number;
  changePercent: string;
}

interface CoinData {
  id: string;
  name: string;
  price: number;
  change?: number;
  changePercent?: string;
  marketCap?: number;
  volume?: number;
  symbol?: string;
}

interface DashboardData {
  stock: StockData;
  crypto: CoinData[];
}

// ─── Sub-components ──────────────────────────────────────────────────────────
function ChangeTag({ value, label }: { value?: number; label?: string }) {
  const display =
    label ??
    (value !== undefined
      ? `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`
      : null);

  if (!display) return null;

  const isPositive =
    display.startsWith("+") ||
    (!display.startsWith("-") && parseFloat(display) > 0);

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "3px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: "0.03em",
        background: isPositive
          ? "rgba(0,224,133,0.12)"
          : "rgba(255,82,82,0.12)",
        color: isPositive ? "#00E085" : "#FF5252",
        border: `1px solid ${
          isPositive ? "rgba(0,224,133,0.25)" : "rgba(255,82,82,0.25)"
        }`,
      }}
    >
      {isPositive ? "▲" : "▼"} {display.replace(/^[+-]/, "")}
    </span>
  );
}

function Skeleton({ w = "100%", h = 16 }: { w?: string | number; h?: number }) {
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: 6,
        background:
          "linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 1.4s infinite linear",
      }}
    />
  );
}

function StockCard({
  stock,
  loading,
}: {
  stock?: StockData;
  loading: boolean;
}) {
  return (
    <div style={styles.card}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={styles.assetIcon}>
            {loading ? "—" : stock?.symbol?.slice(0, 2) ?? "—"}
          </div>

          <div>
            <div
              style={{
                fontSize: 11,
                color: "#6B7280",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: 2,
              }}
            >
              Equity
            </div>

            {loading ? (
              <Skeleton w={80} h={18} />
            ) : (
              <div style={{ fontSize: 18, fontWeight: 700, color: "#F9FAFB" }}>
                {stock?.symbol}
              </div>
            )}
          </div>
        </div>

        <span style={styles.livePill}>● LIVE</span>
      </div>

      {loading ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Skeleton w={160} h={40} />
          <Skeleton w={100} h={22} />
        </div>
      ) : (
        <>
          <div
            style={{
              fontSize: 40,
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
              lineHeight: 1,
              marginBottom: 12,
            }}
          >
            $
            {stock?.price?.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ChangeTag label={stock?.changePercent} />

            {stock?.change !== undefined && (
              <span
                style={{
                  fontSize: 13,
                  color:
                    parseFloat(stock.changePercent ?? "0") >= 0
                      ? "#00E085"
                      : "#FF5252",
                }}
              >
                {stock.change >= 0 ? "+" : ""}
                {stock.change.toFixed(2)} today
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function CryptoRow({ coin, rank }: { coin: CoinData; rank: number }) {
  const pct =
    coin.changePercent ??
    (coin.change !== undefined
      ? `${coin.change >= 0 ? "+" : ""}${coin.change.toFixed(2)}%`
      : null);

  return (
    <div style={styles.cryptoRow}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, flex: 1 }}>
        <span
          style={{
            width: 22,
            textAlign: "right",
            fontSize: 12,
            color: "#4B5563",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {rank}
        </span>

        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: `hsl(${(rank * 67) % 360}, 55%, 22%)`,
            border: `1.5px solid hsl(${(rank * 67) % 360}, 55%, 38%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 11,
            fontWeight: 700,
            color: `hsl(${(rank * 67) % 360}, 80%, 75%)`,
            flexShrink: 0,
          }}
        >
          {(coin.symbol ?? coin.name).slice(0, 3).toUpperCase()}
        </div>

        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#F3F4F6" }}>
            {coin.name}
          </div>

          {coin.symbol && (
            <div
              style={{
                fontSize: 11,
                color: "#6B7280",
                textTransform: "uppercase",
              }}
            >
              {coin.symbol}
            </div>
          )}
        </div>
      </div>

      <div style={{ textAlign: "right" }}>
        <div
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: "#F9FAFB",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          $
          {coin.price?.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </div>

        {pct && <ChangeTag label={pct} />}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Home() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [symbol, setSymbol] = useState("AAPL");
  const [inputVal, setInputVal] = useState("AAPL");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = async (targetSymbol = symbol) => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `http://localhost:5000/dashboard?symbol=${targetSymbol}`
      );

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const result = await res.json();
      setData(result);
    } catch (err: any) {
      setError(err.message ?? "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard("AAPL");
  }, []);

  const handleSearch = () => {
    const trimmed = inputVal.trim().toUpperCase();

    if (!trimmed) return;

    setSymbol(trimmed);
    loadDashboard(trimmed);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <main style={styles.root}>
      <style>{globalCSS}</style>

      <header style={styles.header}>
        <div style={styles.logoGroup}>
          <div style={styles.logoDot} />
          <span style={styles.logoText}>MarketPulse</span>
        </div>

        <div style={styles.headerRight}>
          <span style={styles.networkTag}>● Mainnet</span>
        </div>
      </header>

      <section style={styles.searchSection}>
        <div style={styles.searchRow}>
          <div style={styles.searchWrapper}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6B7280"
              strokeWidth="2"
              style={{ flexShrink: 0 }}
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>

            <input
              style={styles.searchInput}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value.toUpperCase())}
              onKeyDown={handleKey}
              placeholder="Ticker symbol (e.g. TSLA)"
              spellCheck={false}
            />
          </div>

          <button style={styles.searchBtn} onClick={handleSearch} disabled={loading}>
            {loading ? <span style={styles.spinner} /> : "Search"}
          </button>
        </div>

        {error && <div style={styles.errorBanner}>⚠ {error}</div>}
      </section>

      <section style={styles.grid}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={styles.sectionLabel}>Stock Overview</div>

          <StockCard stock={data?.stock} loading={loading} />

          {!loading && data?.stock && (
            <div style={styles.statsRow}>
              {[
                { label: "Symbol", value: data.stock.symbol },
                {
                  label: "Price",
                  value: `$${data.stock.price?.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}`,
                },
                {
                  label: "Change",
                  value:
                    data.stock.changePercent ??
                    `${data.stock.change >= 0 ? "+" : ""}${data.stock.change?.toFixed(
                      2
                    )}%`,
                },
              ].map(({ label, value }) => (
                <div key={label} style={styles.statChip}>
                  <div
                    style={{
                      fontSize: 10,
                      color: "#6B7280",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {label}
                  </div>

                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#E5E7EB",
                      marginTop: 2,
                    }}
                  >
                    {value}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={styles.sectionLabel}>Crypto Markets</div>

            {data?.crypto && (
              <span style={{ fontSize: 12, color: "#6B7280" }}>
                {data.crypto.length} assets
              </span>
            )}
          </div>

          <div style={styles.card}>
            {loading ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <Skeleton w={36} h={36} />

                    <div
                      style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                      }}
                    >
                      <Skeleton w="60%" h={14} />
                      <Skeleton w="35%" h={12} />
                    </div>

                    <Skeleton w={80} h={20} />
                  </div>
                ))}
              </div>
            ) : data?.crypto?.length ? (
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={styles.cryptoHeader}>
                  <span style={{ paddingLeft: 36 }}>Asset</span>
                  <span>Price / 24h</span>
                </div>

                {data.crypto.map((coin, i) => (
                  <CryptoRow key={coin.id} coin={coin} rank={i + 1} />
                ))}
              </div>
            ) : (
              <div
                style={{
                  textAlign: "center",
                  color: "#4B5563",
                  padding: "40px 0",
                }}
              >
                No crypto data available
              </div>
            )}
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        <span>MarketPulse © {new Date().getFullYear()}</span>
        <span style={{ color: "#374151" }}>·</span>
        <span>Real-time market data</span>
      </footer>
    </main>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles: Record<string, React.CSSProperties> = {
  root: {
    minHeight: "100vh",
    background: "#080B14",
    color: "#F9FAFB",
    fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
    paddingBottom: 60,
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "18px 40px",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    background: "rgba(8,11,20,0.9)",
    backdropFilter: "blur(12px)",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  logoGroup: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  logoDot: {
    width: 28,
    height: 28,
    borderRadius: 8,
    background: "linear-gradient(135deg, #00E085 0%, #00B8FF 100%)",
    boxShadow: "0 0 14px rgba(0,224,133,0.4)",
  },
  logoText: {
    fontSize: 18,
    fontWeight: 700,
    color: "#F9FAFB",
    letterSpacing: "-0.01em",
  },
  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: 16,
  },
  networkTag: {
    fontSize: 11,
    fontWeight: 600,
    color: "#00E085",
    background: "rgba(0,224,133,0.1)",
    border: "1px solid rgba(0,224,133,0.2)",
    padding: "4px 12px",
    borderRadius: 999,
    letterSpacing: "0.05em",
  },
  searchSection: {
    maxWidth: 960,
    margin: "0 auto",
    padding: "32px 40px 0",
  },
  searchRow: {
    display: "flex",
    gap: 10,
  },
  searchWrapper: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    gap: 10,
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 10,
    padding: "0 14px",
  },
  searchInput: {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#F9FAFB",
    fontSize: 14,
    fontWeight: 500,
    padding: "11px 0",
    letterSpacing: "0.05em",
  },
  searchBtn: {
    padding: "11px 24px",
    borderRadius: 10,
    border: "1px solid rgba(0,224,133,0.4)",
    background: "rgba(0,224,133,0.1)",
    color: "#00E085",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 8,
    letterSpacing: "0.02em",
    minWidth: 90,
    justifyContent: "center",
  },
  spinner: {
    display: "inline-block",
    width: 14,
    height: 14,
    border: "2px solid rgba(0,224,133,0.3)",
    borderTopColor: "#00E085",
    borderRadius: "50%",
    animation: "spin 0.7s linear infinite",
  },
  errorBanner: {
    marginTop: 12,
    padding: "10px 16px",
    background: "rgba(255,82,82,0.1)",
    border: "1px solid rgba(255,82,82,0.25)",
    borderRadius: 8,
    color: "#FF5252",
    fontSize: 13,
  },
  grid: {
    maxWidth: 960,
    margin: "28px auto 0",
    padding: "0 40px",
    display: "grid",
    gridTemplateColumns: "1fr 1.4fr",
    gap: 24,
    alignItems: "start",
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: 600,
    color: "#6B7280",
    textTransform: "uppercase",
    letterSpacing: "0.12em",
  },
  card: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 16,
    padding: "24px 20px",
    backdropFilter: "blur(4px)",
  },
  assetIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    background:
      "linear-gradient(135deg, rgba(0,184,255,0.2) 0%, rgba(0,224,133,0.2) 100%)",
    border: "1px solid rgba(0,184,255,0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 13,
    fontWeight: 700,
    color: "#00B8FF",
    letterSpacing: "0.02em",
  },
  livePill: {
    fontSize: 10,
    fontWeight: 700,
    color: "#00E085",
    background: "rgba(0,224,133,0.1)",
    border: "1px solid rgba(0,224,133,0.2)",
    padding: "3px 10px",
    borderRadius: 999,
    letterSpacing: "0.08em",
    animation: "pulse 2s ease-in-out infinite",
  },
  statsRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 10,
  },
  statChip: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: 10,
    padding: "10px 12px",
  },
  cryptoHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 0 12px",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    marginBottom: 4,
    fontSize: 11,
    fontWeight: 600,
    color: "#4B5563",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
  },
  cryptoRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 0",
    borderBottom: "1px solid rgba(255,255,255,0.04)",
    borderRadius: 8,
    cursor: "default",
  },
  footer: {
    maxWidth: 960,
    margin: "48px auto 0",
    padding: "0 40px",
    display: "flex",
    gap: 12,
    fontSize: 12,
    color: "#4B5563",
  },
};

const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');

  @keyframes shimmer {
    from { background-position: 200% 0; }
    to { background-position: -200% 0; }
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background: #080B14;
  }

  @media (max-width: 768px) {
    main section {
      padding-left: 20px !important;
      padding-right: 20px !important;
    }
  }
`;