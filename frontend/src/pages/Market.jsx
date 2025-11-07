import React, { useEffect, useRef, useState } from "react";

export default function Market() {
  const containerRef = useRef(null);
  const [activeTab, setActiveTab] = useState("Forex");

  useEffect(() => {
    if (!containerRef.current) return;

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js";
    script.async = true;
    script.type = "text/javascript";
    
    script.innerHTML = JSON.stringify({
      colorTheme: "dark",
      dateRange: "12M",
      showChart: true,
      locale: "fr",
      largeChartUrl: "",
      isTransparent: false,
      showSymbolLogo: true,
      showFloatingTooltip: true,
      width: "100%",
      height: "550",
      plotLineColorGrowing: "rgba(16, 185, 129, 1)",
      plotLineColorFalling: "rgba(239, 68, 68, 1)",
      gridLineColor: "rgba(42, 46, 57, 0)",
      scaleFontColor: "rgba(156, 163, 175, 1)",
      belowLineFillColorGrowing: "rgba(16, 185, 129, 0.1)",
      belowLineFillColorFalling: "rgba(239, 68, 68, 0.1)",
      tabs: [
        {
          title: "Forex",
          symbols: [
            { s: "FX:EURUSD", d: "EUR/USD" },
            { s: "FX:GBPUSD", d: "GBP/USD" },
            { s: "FX:USDJPY", d: "USD/JPY" },
            { s: "FX:USDCHF", d: "USD/CHF" },
          ],
        },
        {
          title: "Crypto",
          symbols: [
            { s: "BINANCE:BTCUSDT", d: "Bitcoin" },
            { s: "BINANCE:ETHUSDT", d: "Ethereum" },
            { s: "BINANCE:BNBUSDT", d: "BNB" },
            { s: "BINANCE:XRPUSDT", d: "XRP" },
          ],
        },
        {
          title: "Matières Premières",
          symbols: [
            { s: "TVC:GOLD", d: "Or" },
            { s: "TVC:SILVER", d: "Argent" },
            { s: "TVC:USOIL", d: "Pétrole" },
          ],
        },
        {
          title: "Indices",
          symbols: [
            { s: "NASDAQ:NDX", d: "NASDAQ" },
            { s: "SP:SPX", d: "S&P 500" },
            { s: "TVC:DAX", d: "DAX" },
          ],
        },
      ],
    });

    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, []);

  const categories = [
    { 
      name: "Forex", 
      icon: "💱", 
      color: "#3b82f6", 
      count: "4 Paires",
      details: ["EUR/USD", "GBP/USD", "USD/JPY", "USD/CHF"]
    },
    { 
      name: "Crypto", 
      icon: "₿", 
      color: "#f59e0b", 
      count: "Top 4",
      details: ["Bitcoin (BTC)", "Ethereum (ETH)", "Binance Coin (BNB)", "Ripple (XRP)"]
    },
    { 
      name: "Matières", 
      icon: "🥇", 
      color: "#10b981", 
      count: "3 Assets",
      details: ["Or (Gold)", "Argent (Silver)", "Pétrole (Oil)"]
    },
    { 
      name: "Indices", 
      icon: "📊", 
      color: "#8b5cf6", 
      count: "Majeurs",
      details: ["NASDAQ 100", "S&P 500", "DAX 40"]
    },
  ];

  return (
    <div style={styles.container}>
      {/* Particules d'arrière-plan */}
      <div style={styles.particles}>
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            style={{
              ...styles.particle,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      <div style={styles.wrapper}>
        {/* Barre supérieure avec statistiques en direct */}
        <div style={styles.topBar}>
          <div style={styles.liveIndicator}>
            <span style={styles.pulse}></span>
            <span style={styles.liveText}>EN DIRECT</span>
          </div>
          <div style={styles.stats}>
            <div style={styles.statItem}>
              <span style={styles.statLabel}>Marchés</span>
              <span style={styles.statNumber}>15+</span>
            </div>
            <div style={styles.statDivider}></div>
            <div style={styles.statItem}>
              <span style={styles.statLabel}>Mise à jour</span>
              <span style={styles.statNumber}>Temps réel</span>
            </div>
          </div>
        </div>

        {/* En-tête principal */}
        <div style={styles.header}>
          <h1 style={styles.mainTitle}>
            <span style={styles.titleGradient}>Tableau de Bord</span>
            <br/>
            <span style={styles.titleSubtext}>des Marchés Financiers</span>
          </h1>
          <p style={styles.description}>
            Analyse en temps réel des marchés mondiaux avec données actualisées
          </p>
        </div>

        {/* Navigation par catégories */}
        <div style={styles.categoryNav}>
          {categories.map((cat) => (
            <div
              key={cat.name}
              style={{
                ...styles.categoryCard,
                borderColor: activeTab === cat.name ? cat.color : 'rgba(71, 85, 105, 0.3)',
                background: activeTab === cat.name 
                  ? `linear-gradient(135deg, ${cat.color}15, ${cat.color}05)`
                  : 'rgba(30, 41, 59, 0.4)',
              }}
              onClick={() => setActiveTab(cat.name)}
            >
              <div style={styles.categoryIcon}>{cat.icon}</div>
              <div style={styles.categoryInfo}>
                <div style={{...styles.categoryName, color: activeTab === cat.name ? cat.color : '#e2e8f0'}}>
                  {cat.name}
                </div>
                <div style={styles.categoryCount}>{cat.count}</div>
                
                {/* Liste déroulante des détails */}
                {activeTab === cat.name && (
                  <div style={styles.detailsList}>
                    {cat.details.map((detail, idx) => (
                      <div key={idx} style={styles.detailItem}>
                        <span style={{...styles.detailBullet, background: cat.color}}></span>
                        <span style={styles.detailText}>{detail}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {activeTab === cat.name && (
                <div style={{...styles.activeIndicator, background: cat.color}}></div>
              )}
            </div>
          ))}
        </div>

        {/* Widget principal */}
        <div style={styles.mainWidget}>
          <div style={styles.widgetHeader}>
            <div style={styles.widgetTitle}>
              <span style={styles.widgetIcon}>📈</span>
              Vue d'ensemble du marché
            </div>
            <div style={styles.widgetBadge}>
              TradingView
            </div>
          </div>
          
          <div 
            ref={containerRef}
            style={styles.widgetContainer}
          />
        </div>

        {/* Footer moderne */}
        <div style={styles.footer}>
          <div style={styles.footerContent}>
            <span style={styles.footerIcon}>⚡</span>
            <span style={styles.footerText}>
              Propulsé par TradingView - Données actualisées en temps réel
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#0a0e1a',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  particles: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 0,
  },
  particle: {
    position: 'absolute',
    width: '4px',
    height: '4px',
    background: 'rgba(59, 130, 246, 0.3)',
    borderRadius: '50%',
    animation: 'float 10s infinite ease-in-out',
  },
  wrapper: {
    position: 'relative',
    zIndex: 1,
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '2rem 1rem',
  },
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 1.5rem',
    background: 'rgba(30, 41, 59, 0.6)',
    backdropFilter: 'blur(10px)',
    borderRadius: '1rem',
    marginBottom: '2rem',
    border: '1px solid rgba(71, 85, 105, 0.3)',
  },
  liveIndicator: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  pulse: {
    width: '10px',
    height: '10px',
    background: '#ef4444',
    borderRadius: '50%',
    animation: 'pulse 2s infinite',
    boxShadow: '0 0 10px #ef4444',
  },
  liveText: {
    color: '#ef4444',
    fontWeight: '700',
    fontSize: '0.875rem',
    letterSpacing: '0.1em',
  },
  stats: {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center',
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  statLabel: {
    fontSize: '0.75rem',
    color: '#94a3b8',
    textTransform: 'uppercase',
  },
  statNumber: {
    fontSize: '0.875rem',
    color: '#e2e8f0',
    fontWeight: '700',
  },
  statDivider: {
    width: '1px',
    height: '30px',
    background: 'rgba(71, 85, 105, 0.5)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  mainTitle: {
    fontSize: '3.5rem',
    fontWeight: '900',
    margin: '0 0 1rem 0',
    lineHeight: '1.2',
  },
  titleGradient: {
    background: 'linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  titleSubtext: {
    color: '#cbd5e1',
    fontSize: '2rem',
  },
  description: {
    color: '#94a3b8',
    fontSize: '1.125rem',
    maxWidth: '600px',
    margin: '0 auto',
  },
  categoryNav: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem',
  },
  categoryCard: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1.25rem',
    borderRadius: '1rem',
    border: '2px solid',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    backdropFilter: 'blur(10px)',
  },
  categoryIcon: {
    fontSize: '2rem',
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: '1rem',
    fontWeight: '700',
    marginBottom: '0.25rem',
  },
  categoryCount: {
    fontSize: '0.75rem',
    color: '#64748b',
  },
  activeIndicator: {
    position: 'absolute',
    top: '0.5rem',
    right: '0.5rem',
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    boxShadow: '0 0 10px currentColor',
  },
  detailsList: {
    marginTop: '0.75rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    animation: 'slideDown 0.3s ease',
  },
  detailItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.25rem 0',
  },
  detailBullet: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    flexShrink: 0,
  },
  detailText: {
    fontSize: '0.875rem',
    color: '#cbd5e1',
    fontWeight: '500',
  },
  mainWidget: {
    background: 'rgba(15, 23, 42, 0.8)',
    backdropFilter: 'blur(20px)',
    borderRadius: '1.5rem',
    overflow: 'hidden',
    border: '1px solid rgba(71, 85, 105, 0.5)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
  },
  widgetHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.5rem 2rem',
    borderBottom: '1px solid rgba(71, 85, 105, 0.3)',
    background: 'rgba(30, 41, 59, 0.5)',
  },
  widgetTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#e2e8f0',
  },
  widgetIcon: {
    fontSize: '1.5rem',
  },
  widgetBadge: {
    padding: '0.5rem 1rem',
    background: 'rgba(59, 130, 246, 0.2)',
    color: '#60a5fa',
    borderRadius: '0.5rem',
    fontSize: '0.75rem',
    fontWeight: '600',
    border: '1px solid rgba(59, 130, 246, 0.3)',
  },
  widgetContainer: {
    minHeight: '550px',
    padding: '1rem',
  },
  footer: {
    marginTop: '2rem',
    padding: '1.5rem',
    background: 'rgba(30, 41, 59, 0.4)',
    backdropFilter: 'blur(10px)',
    borderRadius: '1rem',
    border: '1px solid rgba(71, 85, 105, 0.3)',
  },
  footerContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
  },
  footerIcon: {
    fontSize: '1.25rem',
  },
  footerText: {
    color: '#94a3b8',
    fontSize: '0.875rem',
  },
};

// Animations CSS
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes pulse {
    0%, 100% {
      opacity: 1;
      transform: scale(1);
    }
    50% {
      opacity: 0.5;
      transform: scale(1.2);
    }
  }
  
  @keyframes float {
    0%, 100% {
      transform: translateY(0) translateX(0);
      opacity: 0;
    }
    10% {
      opacity: 0.3;
    }
    90% {
      opacity: 0.3;
    }
    50% {
      transform: translateY(-100vh) translateX(50px);
    }
  }
  
  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @media (max-width: 768px) {
    .main-title {
      font-size: 2rem !important;
    }
  }
`;
document.head.appendChild(styleSheet);