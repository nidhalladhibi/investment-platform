// dashboard.jsx - Composant React pour le tableau de bord d'Invesbox
// Une plateforme de trading web fictive. Ce dashboard affiche les soldes, un graphique des performances,
// les positions actives et les dernières transactions.

import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Enregistrement des composants Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Données mockées pour le graphique (portefeuille au fil du temps)
const portfolioData = {
  labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juillet', 'Août', 'Sept', 'Oct', 'Nov'],
  datasets: [
    {
      label: 'Valeur du Portefeuille (€)',
      data: [10000, 10500, 10200, 11000, 11500, 12000, 11800, 12500, 13000, 12800, 13500],
      borderColor: 'rgb(75, 192, 192)',
      backgroundColor: 'rgba(75, 192, 192, 0.2)',
      tension: 0.1,
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: true,
      text: 'Évolution du Portefeuille',
    },
  },
};

// Données mockées pour les positions et transactions
const positions = [
  { symbol: 'AAPL', quantity: 50, price: 150.00, value: 7500.00, change: '+2.5%' },
  { symbol: 'GOOGL', quantity: 20, price: 2800.00, value: 56000.00, change: '-1.2%' },
  { symbol: 'TSLA', quantity: 10, price: 250.00, value: 2500.00, change: '+5.8%' },
];

const transactions = [
  { id: 1, type: 'Achat', symbol: 'AAPL', quantity: 10, price: 148.50, date: '2025-11-06' },
  { id: 2, type: 'Vente', symbol: 'TSLA', quantity: 5, price: 245.00, date: '2025-11-05' },
  { id: 3, type: 'Achat', symbol: 'GOOGL', quantity: 5, price: 2790.00, date: '2025-11-04' },
];

const Dashboard = () => {
  const [balance, setBalance] = useState(0);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Simulation de fetch des données utilisateur (remplacez par un vrai appel API)
    const fetchUserData = async () => {
      // Mock data
      setUser({ name: 'Utilisateur Invesbox' });
      setBalance(135000.00);
    };
    fetchUserData();
  }, []);

  if (!user) {
    return <div>Chargement du dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Bienvenue, {user.name}!</h1>
        <div className="balance-card">
          <h2>Solde Total: €{balance.toLocaleString()}</h2>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="chart-section">
          <h3>Graphique des Performances</h3>
          <div className="chart-container">
            <Line data={portfolioData} options={options} />
          </div>
        </section>

        <section className="positions-section">
          <h3>Positions Actives</h3>
          <table className="positions-table">
            <thead>
              <tr>
                <th>Symbole</th>
                <th>Quantité</th>
                <th>Prix (€)</th>
                <th>Valeur (€)</th>
                <th>Variation</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((pos, index) => (
                <tr key={index}>
                  <td>{pos.symbol}</td>
                  <td>{pos.quantity}</td>
                  <td>{pos.price.toFixed(2)}</td>
                  <td>{pos.value.toLocaleString()}</td>
                  <td className={pos.change.startsWith('+') ? 'positive' : 'negative'}>
                    {pos.change}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="transactions-section">
          <h3>Dernières Transactions</h3>
          <table className="transactions-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Symbole</th>
                <th>Quantité</th>
                <th>Prix (€)</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, index) => (
                <tr key={index}>
                  <td>{tx.id}</td>
                  <td className={tx.type === 'Achat' ? 'buy' : 'sell'}>{tx.type}</td>
                  <td>{tx.symbol}</td>
                  <td>{tx.quantity}</td>
                  <td>{tx.price.toFixed(2)}</td>
                  <td>{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>

      <style jsx>{`
        .dashboard {
          font-family: Arial, sans-serif;
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }
        .dashboard-header {
          text-align: center;
          margin-bottom: 30px;
        }
        .balance-card {
          background: #f0f8ff;
          padding: 20px;
          border-radius: 8px;
          margin-top: 10px;
        }
        .dashboard-main {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .chart-section, .positions-section, .transactions-section {
          background: white;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .chart-container {
          height: 300px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
        }
        th, td {
          padding: 10px;
          text-align: left;
          border-bottom: 1px solid #ddd;
        }
        th {
          background: #f4f4f4;
        }
        .positive { color: green; }
        .negative { color: red; }
        .buy { color: green; font-weight: bold; }
        .sell { color: red; font-weight: bold; }
        @media (max-width: 768px) {
          .dashboard-main {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;