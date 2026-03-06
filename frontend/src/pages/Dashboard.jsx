
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import '../styles/dashboard.css';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Dashboard({ userAccounts = [], onNavigate }) {
  const [portfolioData, setPortfolioData] = useState(null);
  const [filter, setFilter] = useState('All');
  const [hideBalance, setHideBalance] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPortfolioData();
  }, [filter, userAccounts]);

  const fetchPortfolioData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:8081/api/portfolio/data`, {
        params: { filter }
      });
      setPortfolioData(response.data);
    } catch (error) {
      console.error('Error fetching portfolio data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="dashboard-container"><p>Loading...</p></div>;
  }

  if (!portfolioData) {
    return <div className="dashboard-container"><p>No data available</p></div>;
  }

  const { totalBalance, accounts, assetAllocation } = portfolioData;
  const USD_TO_INR = 83.12;
  
  // Calculate user-added accounts total
  let userAccountsTotal = 0;
  userAccounts.forEach(acc => {
    if (acc.currency === 'USD') {
      userAccountsTotal += acc.balance;
    } else if (acc.currency === 'INR') {
      userAccountsTotal += acc.balance / USD_TO_INR;
    }
  });

  // Combined total (backend + user-added accounts)
  const combinedTotal = totalBalance + userAccountsTotal;
  const combinedTotalINR = combinedTotal * USD_TO_INR;
  
  const formattedBalance = `$${combinedTotal.toFixed(2)}`;
  const formattedBalanceINR = hideBalance ? '•••••' : `₹${combinedTotalINR.toFixed(2)}`;

  // Prepare chart data
  const chartLabels = Object.keys(assetAllocation);
  const chartData = Object.values(assetAllocation).map(asset => asset.amount);
  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#6366f1'];

  const doughnutData = {
    labels: chartLabels,
    datasets: [
      {
        data: chartData,
        backgroundColor: colors,
        borderColor: '#1f2937',
        borderWidth: 2,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#fff',
          font: { size: 12 },
          padding: 15,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = `$${context.parsed.toFixed(0)}`;
            const percentage = chartLabels.includes(label) ? 
              ((chartData[context.dataIndex] / chartData.reduce((a, b) => a + b, 0) * 100).toFixed(0)) : '0';
            return `${label}: ${value} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="header">
        <h1>My Portfolio</h1>
        <div className="balance-section">
          <div className="balance-container">
            <h2 className="balance-text">{formattedBalance}</h2>
            <p className="balance-text-inr">{formattedBalanceINR}</p>
          </div>
          <button 
            className="hide-toggle"
            onClick={() => setHideBalance(!hideBalance)}
          >
            {hideBalance ? 'Show INR' : 'Hide INR'}
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {['All', 'US', 'India'].map((tab) => (
          <button
            key={tab}
            className={`tab ${filter === tab ? 'active' : ''}`}
            onClick={() => setFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Asset Allocation */}
      <div className="asset-allocation-section">
        <h3>Asset Allocation</h3>
        <div className="chart-container">
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </div>
      </div>

      {/* Accounts Overview */}
      <div className="accounts-section">
        <h3>Accounts Overview</h3>
        
        <div className="accounts-grid">
          {/* US Accounts */}
          <div className="account-column">
            <h4>US Accounts</h4>
            {accounts
              .filter(acc => acc.region === 'US')
              .map(account => (
                <div key={account.id} className="account-item">
                  <div className="account-info">
                    <p className="account-name">{account.name}</p>
                    <p className="account-balance">
                      {account.currency} {account.balance.toFixed(0)}
                    </p>
                  </div>
                  <button className="account-arrow">&gt;</button>
                </div>
              ))}
          </div>

          {/* India Accounts */}
          <div className="account-column">
            <h4>India Accounts</h4>
            {accounts
              .filter(acc => acc.region === 'India')
              .map(account => (
                <div key={account.id} className="account-item">
                  <div className="account-info">
                    <p className="account-name">{account.name}</p>
                    <p className="account-balance">
                      {account.currency} {account.balance.toFixed(0)}
                    </p>
                  </div>
                  <button className="account-arrow">&gt;</button>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <button className="nav-item active" onClick={() => onNavigate('home')}>
          <span className="icon">🏠</span>
          <p>Home</p>
        </button>
        <button className="nav-item" onClick={() => onNavigate('assets')}>
          <span className="icon">💎</span>
          <p>Assets</p>
        </button>
        <button className="nav-item">
          <span className="icon">📊</span>
          <p>Pie Chart</p>
        </button>
        <button className="nav-item">
          <span className="icon">📝</span>
          <p>Tax Info</p>
        </button>
      </nav>
    </div>
  );
}
