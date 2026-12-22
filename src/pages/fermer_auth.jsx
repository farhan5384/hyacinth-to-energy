import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/farmer-auth.css";

// Import profile image
import profilePic from "../images/profile_pic_1.jpg";

// Dummy data for demonstration
const initialFarmers = [
  {
    id: 1,
    name: "Abdul Rahman",
    email: "abdul@farmer.com",
    password: "1234",
    phone: "+880 1712 345678",
    location: "Dhaka District",
    joinDate: "2025-01-15",
    totalEarnings: 125000,
    hyacinthCollected: 1250,
    profilePic: profilePic,
    performanceRating: 4.8,
  },
];

const initialOrders = [
  {
    id: 1001,
    date: "2023-10-15",
    quantity: 150,
    price: 15000,
    status: "Completed",
    type: "Hyacinth Collection",
  },
  {
    id: 1002,
    date: "2023-10-18",
    quantity: 200,
    price: 20000,
    status: "In Progress",
    type: "Hyacinth Collection",
  },
  {
    id: 1003,
    date: "2023-10-20",
    quantity: 100,
    price: 10000,
    status: "Pending",
    type: "Hyacinth Collection",
  },
  {
    id: 1004,
    date: "2023-10-22",
    quantity: 250,
    price: 25000,
    status: "Completed",
    type: "Hyacinth Collection",
  },
];

const monthlyRevenue = [
  { month: "Apr", earnings: 25000 },
  { month: "May", earnings: 32000 },
  { month: "Jun", earnings: 28000 },
  { month: "Jul", earnings: 40000 },
  { month: "Aug", earnings: 36000 },
  { month: "Sep", earnings: 42000 },
  { month: "Oct", earnings: 45000 },
];

const weeklyCollection = [
  { week: "Week 1", collected: 320 },
  { week: "Week 2", collected: 280 },
  { week: "Week 3", collected: 350 },
  { week: "Week 4", collected: 400 },
];

const FarmerAuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    location: "",
  });
  const [hyacinthAmount, setHyacinthAmount] = useState(500);
  const [manualInput, setManualInput] = useState("");
  const [inputMode, setInputMode] = useState("slider");
  const [activeSection, setActiveSection] = useState("overview");
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      setHyacinthAmount(currentUser.hyacinthCollected);
      setManualInput(currentUser.hyacinthCollected.toString());
    }
  }, [currentUser]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      alert("Please enter both email and password");
      return;
    }

    const user = initialFarmers.find(
      (farmer) =>
        farmer.email === formData.email && farmer.password === formData.password
    );

    if (user) {
      setIsLoggedIn(true);
      setCurrentUser(user);
    } else {
      alert("Invalid email or password");
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match");
      return;
    }

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.phone ||
      !formData.location
    ) {
      alert("Please fill all fields");
      return;
    }

    const newUser = {
      id: initialFarmers.length + 1,
      name: formData.name,
      email: formData.email,
      password: formData.password,
      phone: formData.phone,
      location: formData.location,
      joinDate: new Date().toISOString().split("T")[0],
      totalEarnings: 0,
      hyacinthCollected: 0,
      profilePic: profilePic,
      performanceRating: 4.5,
    };

    setIsLoggedIn(true);
    setCurrentUser(newUser);
    alert("Registration successful! You are now logged in.");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      phone: "",
      location: "",
    });
    navigate("/");
  };

  const handleHyacinthSliderChange = (e) => {
    const value = Number(e.target.value);
    setHyacinthAmount(value);
    setManualInput(value.toString());
  };

  const handleManualInputChange = (e) => {
    const value = e.target.value;
    setManualInput(value);

    if (!isNaN(value) && value !== "") {
      const numValue = Math.min(2000, Math.max(0, parseInt(value)));
      setHyacinthAmount(numValue);
    }
  };

  const updateHyacinth = () => {
    const finalAmount = Math.min(2000, Math.max(0, parseInt(manualInput) || 0));
    setCurrentUser({
      ...currentUser,
      hyacinthCollected: finalAmount,
    });
    setHyacinthAmount(finalAmount);

    // Show success notification
    const notification = document.createElement("div");
    notification.className = "success-notification";
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-icon">✅</span>
        <span>Hyacinth amount updated to ${finalAmount} kg successfully!</span>
      </div>
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.add("show");
    }, 10);

    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  };

  const applyManualInput = () => {
    const numValue = Math.min(2000, Math.max(0, parseInt(manualInput) || 0));
    setHyacinthAmount(numValue);
    setManualInput(numValue.toString());
    setInputMode("slider");
  };

  if (isLoggedIn && currentUser) {
    return (
      <div className="farmer-dashboard">
        <header className="dashboard-header">
          <div className="container">
            <div className="header-content">
              <Link to="/" className="logo-link">
                <h1>EcoChar</h1>
              </Link>
              <div className="user-info">
                <span className="user-greeting">Hello, {currentUser.name}</span>
                <button className="logout-btn" onClick={handleLogout}>
                  <span className="logout-icon">🚪</span>
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="dashboard-container">
          <div className="sidebar">
            <div className="profile-card">
              <div className="profile-pic">
                <img src={currentUser.profilePic} alt={currentUser.name} />
              </div>
              <h2>{currentUser.name}</h2>
              <p>{currentUser.location}</p>
              <div className="member-since">
                <span className="calendar-icon">📅</span>
                Member since: {currentUser.joinDate}
              </div>
            </div>

            <nav className="sidebar-nav">
              <ul>
                <li>
                  <a
                    href="#overview"
                    className={activeSection === "overview" ? "active" : ""}
                    onClick={() => setActiveSection("overview")}
                  >
                    <span className="nav-icon">📊</span>
                    Overview
                  </a>
                </li>
                <li>
                  <a
                    href="#orders"
                    className={activeSection === "orders" ? "active" : ""}
                    onClick={() => setActiveSection("orders")}
                  >
                    <span className="nav-icon">📦</span>
                    Orders
                  </a>
                </li>
                <li>
                  <a
                    href="#inventory"
                    className={activeSection === "inventory" ? "active" : ""}
                    onClick={() => setActiveSection("inventory")}
                  >
                    <span className="nav-icon">🌿</span>
                    Inventory
                  </a>
                </li>
                <li>
                  <a
                    href="#earnings"
                    className={activeSection === "earnings" ? "active" : ""}
                    onClick={() => setActiveSection("earnings")}
                  >
                    <span className="nav-icon">💰</span>
                    Earnings
                  </a>
                </li>
                <li>
                  <a
                    href="#profile"
                    className={activeSection === "profile" ? "active" : ""}
                    onClick={() => setActiveSection("profile")}
                  >
                    <span className="nav-icon">👤</span>
                    Profile
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="main-content">
            {activeSection === "overview" && (
              <section id="overview" className="dashboard-section">
                <h2>Dashboard Overview</h2>
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon">💰</div>
                    <div className="stat-info">
                      <h3>Total Earnings</h3>
                      <p className="stat-value">
                        ৳{currentUser.totalEarnings.toLocaleString()}
                      </p>
                      <p className="stat-change">+12% from last month</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">🌿</div>
                    <div className="stat-info">
                      <h3>Hyacinth Collected</h3>
                      <p className="stat-value">
                        {currentUser.hyacinthCollected} kg
                      </p>
                      <p className="stat-change">+8% from last month</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">📦</div>
                    <div className="stat-info">
                      <h3>Active Orders</h3>
                      <p className="stat-value">
                        {
                          initialOrders.filter(
                            (order) => order.status !== "Completed"
                          ).length
                        }
                      </p>
                      <p className="stat-change">2 new this week</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">⭐</div>
                    <div className="stat-info">
                      <h3>Performance Rating</h3>
                      <p className="stat-value">
                        {currentUser.performanceRating}/5
                      </p>
                      <p className="stat-change">Excellent</p>
                    </div>
                  </div>
                </div>

                <div className="charts-row">
                  <div className="chart-container">
                    <h3>Monthly Revenue (৳)</h3>
                    <div className="chart">
                      {monthlyRevenue.map((monthData, index) => (
                        <div key={index} className="chart-bar-container">
                          <div className="chart-bar">
                            <div
                              className="bar-fill"
                              style={{
                                height: `${
                                  (monthData.earnings / 50000) * 100
                                }%`,
                              }}
                            ></div>
                          </div>
                          <span className="bar-label">{monthData.month}</span>
                          <span className="bar-value">
                            ৳{monthData.earnings.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="chart-container">
                    <h3>Weekly Collection (kg)</h3>
                    <div className="chart">
                      {weeklyCollection.map((weekData, index) => (
                        <div key={index} className="chart-bar-container">
                          <div className="chart-bar">
                            <div
                              className="bar-fill collection"
                              style={{
                                height: `${(weekData.collected / 500) * 100}%`,
                              }}
                            ></div>
                          </div>
                          <span className="bar-label">{weekData.week}</span>
                          <span className="bar-value">
                            {weekData.collected} kg
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeSection === "orders" && (
              <section id="orders" className="dashboard-section">
                <h2>Recent Orders</h2>
                <div className="orders-table-container">
                  <table className="orders-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Quantity (kg)</th>
                        <th>Price (৳)</th>
                        <th>Status</th>
                        <th>Type</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {initialOrders.map((order) => (
                        <tr key={order.id} className="order-row">
                          <td>#{order.id}</td>
                          <td>{order.date}</td>
                          <td>{order.quantity} kg</td>
                          <td>৳{order.price.toLocaleString()}</td>
                          <td>
                            <span
                              className={`status-badge ${order.status
                                .toLowerCase()
                                .replace(" ", "-")}`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td>{order.type}</td>
                          <td>
                            <button className="action-btn small">View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {activeSection === "inventory" && (
              <section id="inventory" className="dashboard-section">
                <h2>Hyacinth Inventory Management</h2>
                <div className="inventory-card">
                  <div className="inventory-info">
                    <h3>Current Hyacinth Amount</h3>
                    <p className="inventory-value">
                      {currentUser.hyacinthCollected} kg
                    </p>

                    <div className="input-mode-toggle">
                      <button
                        className={inputMode === "slider" ? "active" : ""}
                        onClick={() => setInputMode("slider")}
                      >
                        Slider
                      </button>
                      <button
                        className={inputMode === "manual" ? "active" : ""}
                        onClick={() => setInputMode("manual")}
                      >
                        Manual Input
                      </button>
                    </div>

                    {inputMode === "slider" ? (
                      <div className="inventory-controls">
                        <label htmlFor="hyacinthAmount">
                          Adjust Amount (kg):
                        </label>
                        <input
                          type="range"
                          id="hyacinthAmount"
                          min="0"
                          max="2000"
                          value={hyacinthAmount}
                          onChange={handleHyacinthSliderChange}
                          className="hyacinth-slider"
                        />
                        <div className="slider-values">
                          <span>0 kg</span>
                          <span>2000 kg</span>
                        </div>
                        <span className="amount-display">
                          {hyacinthAmount} kg
                        </span>
                      </div>
                    ) : (
                      <div className="manual-input-controls">
                        <label htmlFor="manualHyacinth">
                          Enter Amount (kg):
                        </label>
                        <input
                          type="number"
                          id="manualHyacinth"
                          min="0"
                          max="2000"
                          value={manualInput}
                          onChange={handleManualInputChange}
                          className="manual-input"
                        />
                        <button
                          className="apply-btn"
                          onClick={applyManualInput}
                        >
                          Apply
                        </button>
                      </div>
                    )}

                    <button className="update-btn" onClick={updateHyacinth}>
                      Update Inventory
                    </button>
                  </div>

                  <div className="inventory-visual">
                    <div className="storage-container">
                      <div className="storage-bar">
                        <div
                          className="storage-fill"
                          style={{
                            height: `${
                              (currentUser.hyacinthCollected / 2000) * 100
                            }%`,
                          }}
                        ></div>
                      </div>
                      <div className="storage-label">
                        <span>0 kg</span>
                        <span className="current-amount">
                          {currentUser.hyacinthCollected} kg
                        </span>
                        <span>2000 kg</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeSection === "earnings" && (
              <section id="earnings" className="dashboard-section">
                <h2>Earnings & Revenue</h2>
                <div className="earnings-summary">
                  <div className="earnings-card">
                    <h3>Total Earnings</h3>
                    <p className="earnings-amount">
                      ৳{currentUser.totalEarnings.toLocaleString()}
                    </p>
                    <p className="earnings-change">+12% from last month</p>
                  </div>
                  <div className="earnings-card">
                    <h3>This Month</h3>
                    <p className="earnings-amount">৳45,000</p>
                    <p className="earnings-change">+8% from last month</p>
                  </div>
                  <div className="earnings-card">
                    <h3>Avg. per Order</h3>
                    <p className="earnings-amount">৳17,500</p>
                    <p className="earnings-change">+5% from last month</p>
                  </div>
                </div>

                <div className="revenue-chart">
                  <h3>Monthly Revenue Trend (৳)</h3>
                  <div className="chart-container">
                    {monthlyRevenue.map((monthData, index) => (
                      <div key={index} className="chart-bar-container">
                        <div className="chart-bar">
                          <div
                            className="bar-fill"
                            style={{
                              height: `${(monthData.earnings / 50000) * 100}%`,
                            }}
                          ></div>
                        </div>
                        <span className="bar-label">{monthData.month}</span>
                        <span className="bar-value">
                          ৳{monthData.earnings.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {activeSection === "profile" && (
              <section id="profile" className="dashboard-section">
                <h2>Profile Settings</h2>
                <div className="profile-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        value={currentUser.name}
                        disabled
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        value={currentUser.email}
                        disabled
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        value={currentUser.phone}
                        disabled
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="location">Location</label>
                      <input
                        type="text"
                        id="location"
                        value={currentUser.location}
                        disabled
                      />
                    </div>
                  </div>

                  <div className="form-actions">
                    <button className="update-profile-btn">Edit Profile</button>
                    <button className="change-password-btn">
                      Change Password
                    </button>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1>EcoChar</h1>
          <p>Farmer Portal</p>
        </div>

        <div className="auth-tabs">
          <button
            className={`tab-btn ${isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={`tab-btn ${!isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        {isLogin ? (
          <form className="auth-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="login-email">Email Address</label>
              <input
                type="email"
                id="login-email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <input
                type="password"
                id="login-password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>
            <button type="submit" className="auth-btn">
              Login
            </button>

            {/* <div className="demo-credentials">
              <p>Demo credentials:</p>
              <p>Email: abdul@farmer.com</p>
              <p>Password: password123</p>
            </div> */}
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleRegister}>
            <div className="form-group">
              <label htmlFor="register-name">Full Name</label>
              <input
                type="text"
                id="register-name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="register-email">Email Address</label>
              <input
                type="email"
                id="register-email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="register-password">Password</label>
              <input
                type="password"
                id="register-password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="register-confirm-password">
                Confirm Password
              </label>
              <input
                type="password"
                id="register-confirm-password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="register-phone">Phone Number</label>
              <input
                type="tel"
                id="register-phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="register-location">Location</label>
              <input
                type="text"
                id="register-location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
              />
            </div>
            <button type="submit" className="auth-btn">
              Register
            </button>
          </form>
        )}

        <div className="auth-footer">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span className="auth-link" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? "Register here" : "Login here"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default FarmerAuthPage;
