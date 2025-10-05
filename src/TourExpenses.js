import React, { useState } from 'react';
import './App.css';

function TourExpenses() {
  const [activeNavItem, setActiveNavItem] = useState('tours');

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'tours', label: 'Tours', icon: '🧳' },
    { id: 'venues', label: 'Venues', icon: '📍' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'reports', label: 'Reports', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const budgetMetrics = [
    {
      title: 'Total Budget',
      value: '$850,000',
      subtitle: 'Allocated funds',
      icon: '📁'
    },
    {
      title: 'Spent',
      value: '$425,300',
      subtitle: 'Current expenses',
      icon: '📄'
    },
    {
      title: 'Remaining',
      value: '$424,700',
      subtitle: 'Available budget',
      icon: '🐷'
    },
    {
      title: 'Budget Used',
      value: '50%',
      subtitle: 'Current progress',
      icon: '📈'
    }
  ];

  const expenseCategories = [
    {
      name: 'Transportation',
      amount: '$145,000',
      icon: '🚚'
    },
    {
      name: 'Accommodation',
      amount: '$98,000',
      icon: '🏢'
    },
    {
      name: 'Equipment',
      amount: '$182,300',
      icon: '⚙️',
      clickable: true
    }
  ];

  const recentTransactions = [
    {
      description: 'Hotel Booking - LA',
      date: 'Jul 15, 2025',
      amount: '-$12,500'
    },
    {
      description: 'Equipment Rental',
      date: 'Jul 12, 2025',
      amount: '-$8,750'
    },
    {
      description: 'Tour Bus Service',
      date: 'Jul 10, 2025',
      amount: '-$15,000'
    }
  ];

  const expenseTracking = [
    {
      date: 'Jul 15, 2025',
      description: 'Hotel Booking - LA',
      category: 'Accommodation',
      amount: '-$12,500',
      status: 'Paid',
      statusType: 'success'
    },
    {
      date: 'Jul 12, 2025',
      description: 'Equipment Rental',
      category: 'Equipment',
      amount: '-$8,750',
      status: 'Pending',
      statusType: 'warning'
    },
    {
      date: 'Jul 10, 2025',
      description: 'Tour Bus Service',
      category: 'Transportation',
      amount: '-$15,000',
      status: 'Paid',
      statusType: 'success'
    }
  ];

  const handleNavClick = (itemId) => {
    setActiveNavItem(itemId);
    console.log('Navigation clicked:', itemId);
  };

  const handleAddExpense = () => {
    console.log('Add expense clicked');
    alert('Opening add expense form');
  };

  const handleCategoryClick = (categoryName) => {
    console.log('Category clicked:', categoryName);
    alert(`Viewing details for ${categoryName}`);
  };

  const handleFilterClick = () => {
    console.log('Filter clicked');
    alert('Opening filter options');
  };

  const handleExportClick = () => {
    console.log('Export clicked');
    alert('Exporting expense data');
  };

  const handleExpenseMenuClick = (expenseId) => {
    console.log('Expense menu clicked:', expenseId);
    alert(`Opening menu for expense ${expenseId}`);
  };

  return (
    <div className="dashboard-container">
      {/* Left Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h1 className="sidebar-brand">Sound Squeeze</h1>
        </div>
        <nav className="sidebar-nav">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeNavItem === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="dashboard-header">
          <h2 className="dashboard-title">Tour Expenses</h2>
          <div className="header-actions">
            <div className="notification-bell">
              <span className="bell-icon">🔔</span>
            </div>
            <div className="profile-picture">
              <span className="profile-avatar">👩‍🦰</span>
            </div>
          </div>
        </div>

        {/* Tour Expenses Section */}
        <div className="tour-expenses-section">
          <div className="section-header">
            <div>
              <h3 className="section-title">Summer Stadium Tour 2025</h3>
              <p className="section-subtitle">Financial Overview & Expense Tracking</p>
            </div>
          </div>

          <div className="budget-metrics-grid">
            {budgetMetrics.map((metric, index) => (
              <div key={index} className="budget-metric-card">
                <div className="metric-icon">{metric.icon}</div>
                <div className="metric-content">
                  <div className="metric-value">{metric.value}</div>
                  <div className="metric-title">{metric.title}</div>
                  <div className="metric-subtitle">{metric.subtitle}</div>
                </div>
              </div>
            ))}
            <button className="add-expense-btn" onClick={handleAddExpense}>
              <span className="add-icon">+</span>
              Add Expense
            </button>
          </div>
        </div>

        {/* Expense Categories Section */}
        <div className="expense-categories-section">
          <h3 className="section-title">Expense Categories</h3>
          <div className="categories-list">
            {expenseCategories.map((category, index) => (
              <div 
                key={index} 
                className={`category-item ${category.clickable ? 'clickable' : ''}`}
                onClick={() => category.clickable && handleCategoryClick(category.name)}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
                <span className="category-amount">{category.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions Section */}
        <div className="recent-transactions-section">
          <h3 className="section-title">Recent Transactions</h3>
          <div className="transactions-list">
            {recentTransactions.map((transaction, index) => (
              <div key={index} className="transaction-item">
                <div className="transaction-content">
                  <span className="transaction-description">{transaction.description}</span>
                  <span className="transaction-date">{transaction.date}</span>
                </div>
                <span className="transaction-amount">{transaction.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Expense Tracking Section */}
        <div className="expense-tracking-section">
          <div className="section-header">
            <h3 className="section-title">Expense Tracking</h3>
            <div className="tracking-controls">
              <button className="filter-btn" onClick={handleFilterClick}>
                Filter <span className="dropdown-arrow">▼</span>
              </button>
              <button className="export-btn" onClick={handleExportClick}>
                Export <span className="download-icon">⬇️</span>
              </button>
            </div>
          </div>

          <div className="expense-table">
            <div className="table-header">
              <div className="table-cell">Date</div>
              <div className="table-cell">Description</div>
              <div className="table-cell">Category</div>
              <div className="table-cell">Amount</div>
              <div className="table-cell">Status</div>
              <div className="table-cell">Actions</div>
            </div>
            <div className="table-body">
              {expenseTracking.map((expense, index) => (
                <div key={index} className="table-row">
                  <div className="table-cell">{expense.date}</div>
                  <div className="table-cell">{expense.description}</div>
                  <div className="table-cell">{expense.category}</div>
                  <div className="table-cell amount-cell">{expense.amount}</div>
                  <div className="table-cell">
                    <span className={`status-tag ${expense.statusType}`}>
                      {expense.status}
                    </span>
                  </div>
                  <div className="table-cell">
                    <button 
                      className="expense-menu-btn"
                      onClick={() => handleExpenseMenuClick(index)}
                    >
                      ⋮
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TourExpenses;
