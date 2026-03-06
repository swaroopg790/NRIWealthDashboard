import React, { useState, useEffect } from 'react';
import '../styles/assets.css';

export default function Assets({ userAccounts, setUserAccounts, onNavigate }) {
  const [formData, setFormData] = useState({
    accountName: '',
    region: 'USA',
    accountType: 'Savings',
    balance: '',
    currency: 'USD'
  });

  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'balance' ? (value === '' ? '' : parseFloat(value)) : value
    }));
  };

  const handleAddAccount = (e) => {
    e.preventDefault();
    
    if (!formData.accountName || !formData.balance) {
      alert('Please fill in all fields');
      return;
    }

    const newAccount = {
      id: `user-${Date.now()}`,
      name: formData.accountName,
      region: formData.region === 'USA' ? 'US' : 'India',
      balance: parseFloat(formData.balance),
      currency: formData.currency,
      accountType: formData.accountType,
      isUserAdded: true
    };

    setUserAccounts([...userAccounts, newAccount]);
    setFormData({
      accountName: '',
      region: 'USA',
      accountType: 'Savings',
      balance: '',
      currency: 'USD'
    });
  };

  const handleDeleteAccount = (id) => {
    setUserAccounts(userAccounts.filter(acc => acc.id !== id));
    setEditingId(null);
  };

  const handleEditStart = (account) => {
    setEditingId(account.id);
    setEditFormData({
      accountName: account.name,
      balance: account.balance,
      accountType: account.accountType
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: name === 'balance' ? (value === '' ? '' : parseFloat(value)) : value
    }));
  };

  const handleEditSave = (id) => {
    if (!editFormData.accountName || !editFormData.balance) {
      alert('Please fill in all fields');
      return;
    }

    setUserAccounts(userAccounts.map(acc => 
      acc.id === id 
        ? {
            ...acc,
            name: editFormData.accountName,
            balance: editFormData.balance,
            accountType: editFormData.accountType
          }
        : acc
    ));
    setEditingId(null);
  };

  const usaAccounts = userAccounts.filter(acc => acc.region === 'US' && acc.isUserAdded);
  const indiaAccounts = userAccounts.filter(acc => acc.region === 'India' && acc.isUserAdded);

  const totalUSA = usaAccounts.reduce((sum, acc) => sum + acc.balance, 0);
  const totalIndia = indiaAccounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <div className="assets-container">
      {/* Header */}
      <div className="assets-header">
        <h1>My Assets</h1>
        <p className="assets-subtitle">Add and manage your investment accounts</p>
      </div>

      {/* Add Account Form */}
      <div className="add-account-section">
        <h3>Add New Account</h3>
        <form onSubmit={handleAddAccount} className="add-account-form">
          <div className="form-group">
            <label>Account Name</label>
            <input
              type="text"
              name="accountName"
              value={formData.accountName}
              onChange={handleInputChange}
              placeholder="e.g., My Brokerage Account"
              className="form-input"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Region</label>
              <select
                name="region"
                value={formData.region}
                onChange={handleInputChange}
                className="form-select"
              >
                <option value="USA">USA</option>
                <option value="India">India</option>
              </select>
            </div>

            <div className="form-group">
              <label>Currency</label>
              <select
                name="currency"
                value={formData.currency}
                onChange={handleInputChange}
                className="form-select"
              >
                <option value="USD">USD ($)</option>
                <option value="INR">INR (₹)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Account Type</label>
              <select
                name="accountType"
                value={formData.accountType}
                onChange={handleInputChange}
                className="form-select"
              >
                <option value="Savings">Savings</option>
                <option value="Investment">Investment</option>
                <option value="Brokerage">Brokerage</option>
                <option value="Mutual Fund">Mutual Fund</option>
                <option value="Crypto">Crypto</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Balance</label>
            <div className="balance-input-group">
              <span className="currency-symbol">
                {formData.currency === 'USD' ? '$' : '₹'}
              </span>
              <input
                type="number"
                name="balance"
                value={formData.balance}
                onChange={handleInputChange}
                placeholder="0.00"
                step="0.01"
                className="form-input balance-input"
              />
            </div>
          </div>

          <button type="submit" className="btn-add-account">
            + Add Account
          </button>
        </form>
      </div>

      {/* USA Accounts */}
      <div className="accounts-list-section">
        <h3>USA Accounts</h3>
        {usaAccounts.length === 0 ? (
          <p className="no-accounts">No USA accounts added yet</p>
        ) : (
          <div className="accounts-list">
            {usaAccounts.map(account => (
              <div key={account.id} className="account-card">
                {editingId === account.id ? (
                  <div className="account-edit-form">
                    <input
                      type="text"
                      name="accountName"
                      value={editFormData.accountName}
                      onChange={handleEditChange}
                      className="form-input"
                    />
                    <input
                      type="number"
                      name="balance"
                      value={editFormData.balance}
                      onChange={handleEditChange}
                      step="0.01"
                      className="form-input"
                    />
                    <select
                      name="accountType"
                      value={editFormData.accountType}
                      onChange={handleEditChange}
                      className="form-select"
                    >
                      <option value="Savings">Savings</option>
                      <option value="Investment">Investment</option>
                      <option value="Brokerage">Brokerage</option>
                      <option value="Mutual Fund">Mutual Fund</option>
                      <option value="Crypto">Crypto</option>
                    </select>
                    <div className="edit-buttons">
                      <button
                        className="btn-save"
                        onClick={() => handleEditSave(account.id)}
                      >
                        Save
                      </button>
                      <button
                        className="btn-cancel"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="account-card-content">
                      <div className="account-info">
                        <h4>{account.name}</h4>
                        <p className="account-type">{account.accountType}</p>
                      </div>
                      <div className="account-balance">
                        <p className="balance-amount">
                          {account.currency} {account.balance.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <div className="account-actions">
                      <button
                        className="btn-edit"
                        onClick={() => handleEditStart(account)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDeleteAccount(account.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
            <div className="account-total">
              <span>Total USA Accounts:</span>
              <span className="total-amount">${totalUSA.toFixed(2)}</span>
            </div>
          </div>
        )}
      </div>

      {/* India Accounts */}
      <div className="accounts-list-section">
        <h3>India Accounts</h3>
        {indiaAccounts.length === 0 ? (
          <p className="no-accounts">No India accounts added yet</p>
        ) : (
          <div className="accounts-list">
            {indiaAccounts.map(account => (
              <div key={account.id} className="account-card">
                {editingId === account.id ? (
                  <div className="account-edit-form">
                    <input
                      type="text"
                      name="accountName"
                      value={editFormData.accountName}
                      onChange={handleEditChange}
                      className="form-input"
                    />
                    <input
                      type="number"
                      name="balance"
                      value={editFormData.balance}
                      onChange={handleEditChange}
                      step="0.01"
                      className="form-input"
                    />
                    <select
                      name="accountType"
                      value={editFormData.accountType}
                      onChange={handleEditChange}
                      className="form-select"
                    >
                      <option value="Savings">Savings</option>
                      <option value="Investment">Investment</option>
                      <option value="Brokerage">Brokerage</option>
                      <option value="Mutual Fund">Mutual Fund</option>
                      <option value="Crypto">Crypto</option>
                    </select>
                    <div className="edit-buttons">
                      <button
                        className="btn-save"
                        onClick={() => handleEditSave(account.id)}
                      >
                        Save
                      </button>
                      <button
                        className="btn-cancel"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="account-card-content">
                      <div className="account-info">
                        <h4>{account.name}</h4>
                        <p className="account-type">{account.accountType}</p>
                      </div>
                      <div className="account-balance">
                        <p className="balance-amount">
                          {account.currency} {account.balance.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <div className="account-actions">
                      <button
                        className="btn-edit"
                        onClick={() => handleEditStart(account)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDeleteAccount(account.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
            <div className="account-total">
              <span>Total India Accounts:</span>
              <span className="total-amount">₹{totalIndia.toFixed(2)}</span>
            </div>
          </div>
        )}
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
