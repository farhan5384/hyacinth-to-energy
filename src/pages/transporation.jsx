import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../../styles/transportation.css";

// Mock data for transportation routes
const initialRoutes = [
  {
    id: 1,
    from: "Dhaka",
    to: "Chittagong",
    distance: 250, // km
    costPerKm: 15, // BDT per km
    carbonPerKm: 0.12, // kg CO2 per km
    estimatedTime: 4.5, // hours
    status: "active",
    vehicleType: "Truck",
    currentLoad: 85, // percentage
  },
  {
    id: 2,
    from: "Khulna",
    to: "Dhaka",
    distance: 280,
    costPerKm: 14,
    carbonPerKm: 0.11,
    estimatedTime: 5,
    status: "active",
    vehicleType: "Van",
    currentLoad: 70,
  },
  {
    id: 3,
    from: "Sylhet",
    to: "Chittagong",
    distance: 320,
    costPerKm: 16,
    carbonPerKm: 0.13,
    estimatedTime: 6,
    status: "inactive",
    vehicleType: "Truck",
    currentLoad: 0,
  },
  {
    id: 4,
    from: "Rajshahi",
    to: "Dhaka",
    distance: 240,
    costPerKm: 14.5,
    carbonPerKm: 0.115,
    estimatedTime: 4,
    status: "active",
    vehicleType: "Van",
    currentLoad: 90,
  },
  {
    id: 5,
    from: "Barisal",
    to: "Chittagong",
    distance: 190,
    costPerKm: 15.5,
    carbonPerKm: 0.125,
    estimatedTime: 3.5,
    status: "maintenance",
    vehicleType: "Truck",
    currentLoad: 0,
  },
];

// Major cities in Bangladesh with approximate coordinates for the map
const cities = [
  { name: "Dhaka", x: 58, y: 42 },
  { name: "Chittagong", x: 75, y: 75 },
  { name: "Khulna", x: 30, y: 65 },
  { name: "Rajshahi", x: 25, y: 25 },
  { name: "Sylhet", x: 75, y: 25 },
  { name: "Barisal", x: 45, y: 80 },
  { name: "Rangpur", x: 15, y: 15 },
  { name: "Mymensingh", x: 50, y: 30 },
];

const TransportationPage = () => {
  const [routes, setRoutes] = useState(initialRoutes);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [optimizedRoute, setOptimizedRoute] = useState(null);
  const [showRouteForm, setShowRouteForm] = useState(false);

  // Calculate route metrics
  const calculateRouteMetrics = (route) => {
    const totalCost = route.distance * route.costPerKm;
    const totalCarbon = route.distance * route.carbonPerKm;
    return { totalCost, totalCarbon };
  };

  // Find optimal route between two cities
  const findOptimalRoute = () => {
    if (!fromCity || !toCity || fromCity === toCity) return;
    
    // In a real app, this would use a routing algorithm
    // For demo, we'll just find the shortest distance route
    const possibleRoutes = routes.filter(
      (route) => route.from === fromCity && route.to === toCity && route.status === "active"
    );
    
    if (possibleRoutes.length > 0) {
      const optimal = possibleRoutes.reduce((prev, current) => 
        prev.distance < current.distance ? prev : current
      );
      setOptimizedRoute(optimal);
    } else {
      // Create a mock optimal route if none exists
      const mockRoute = {
        id: Date.now(),
        from: fromCity,
        to: toCity,
        distance: Math.floor(Math.random() * 300) + 100,
        costPerKm: 14 + Math.random() * 3,
        carbonPerKm: 0.11 + Math.random() * 0.03,
        estimatedTime: Math.floor(Math.random() * 5) + 2,
        status: "active",
        vehicleType: "Truck",
        currentLoad: Math.floor(Math.random() * 30) + 60,
      };
      setOptimizedRoute(mockRoute);
    }
  };

  // Reset the form and optimization
  const resetForm = () => {
    setFromCity("");
    setToCity("");
    setOptimizedRoute(null);
  };

  return (
    <div className="transportation-page">
      <div className="container">
        <h1>Transportation Route Optimization</h1>
        <p className="page-description">
          Optimize water hyacinth transportation routes, view vehicle routes, 
          and minimize costs and carbon emissions using this logistics prototype (demo data).
        </p>

        <div className="transportation-content">
          {/* Map Visualization */}
          <div className="map-section">
            <h2>Bangladesh Transportation Network</h2>
            <div className="map-container">
              <div className="bangladesh-map">
                {/* Draw Bangladesh outline */}
                <div className="map-outline"></div>
                
                {/* Draw cities */}
                {cities.map(city => (
                  <div 
                    key={city.name}
                    className="city-marker"
                    style={{ left: `${city.x}%`, top: `${city.y}%` }}
                    title={city.name}
                  >
                    <div className="city-dot"></div>
                    <span className="city-name">{city.name}</span>
                  </div>
                ))}
                
                {/* Draw active routes */}
                {routes.filter(route => route.status === "active").map(route => {
                  const fromCityData = cities.find(c => c.name === route.from);
                  const toCityData = cities.find(c => c.name === route.to);
                  
                  if (!fromCityData || !toCityData) return null;
                  
                  return (
                    <div 
                      key={route.id}
                      className={`route-line ${selectedRoute?.id === route.id ? 'selected' : ''}`}
                      style={{
                        left: `${fromCityData.x}%`,
                        top: `${fromCityData.y}%`,
                        width: `${Math.sqrt(
                          Math.pow(toCityData.x - fromCityData.x, 2) + 
                          Math.pow(toCityData.y - fromCityData.y, 2)
                        ) * 10}%`,
                        transform: `rotate(${Math.atan2(
                          toCityData.y - fromCityData.y, 
                          toCityData.x - fromCityData.x
                        ) * 180 / Math.PI}deg)`,
                      }}
                      onClick={() => setSelectedRoute(route)}
                    >
                      <div className="route-tooltip">
                        {route.from} → {route.to} ({route.distance} km)
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="map-legend">
              <div className="legend-item">
                <div className="legend-color active-route"></div>
                <span>Active Routes</span>
              </div>
              <div className="legend-item">
                <div className="legend-color optimized-route"></div>
                <span>Optimized Route</span>
              </div>
              <div className="legend-item">
                <div className="legend-color city-marker"></div>
                <span>Cities</span>
              </div>
            </div>
          </div>

          {/* Route Optimization Section */}
          <div className="optimization-section">
            <h2>Find Optimal Route</h2>
            
            <div className="optimization-form">
              <div className="form-group">
                <label htmlFor="fromCity">From:</label>
                <select 
                  id="fromCity" 
                  value={fromCity} 
                  onChange={(e) => setFromCity(e.target.value)}
                >
                  <option value="">Select origin</option>
                  {cities.map(city => (
                    <option key={city.name} value={city.name}>{city.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="toCity">To:</label>
                <select 
                  id="toCity" 
                  value={toCity} 
                  onChange={(e) => setToCity(e.target.value)}
                >
                  <option value="">Select destination</option>
                  {cities.map(city => (
                    <option key={city.name} value={city.name}>{city.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-buttons">
                <button 
                  className="optimize-btn"
                  onClick={findOptimalRoute}
                  disabled={!fromCity || !toCity || fromCity === toCity}
                >
                  Find Optimal Route
                </button>
                <button className="reset-btn" onClick={resetForm}>
                  Reset
                </button>
              </div>
            </div>
            
            {optimizedRoute && (
              <div className="optimization-results">
                <h3>Optimal Route Found</h3>
                <div className="route-card optimized">
                  <div className="route-header">
                    <h4>{optimizedRoute.from} → {optimizedRoute.to}</h4>
                    <span className="badge optimized">Optimized</span>
                  </div>
                  
                  <div className="route-details">
                    <div className="detail-item">
                      <span className="label">Distance:</span>
                      <span className="value">{optimizedRoute.distance} km</span>
                    </div>
                    
                    <div className="detail-item">
                      <span className="label">Estimated Time:</span>
                      <span className="value">{optimizedRoute.estimatedTime} hours</span>
                    </div>
                    
                    <div className="detail-item">
                      <span className="label">Vehicle Type:</span>
                      <span className="value">{optimizedRoute.vehicleType}</span>
                    </div>
                    
                    <div className="detail-item">
                      <span className="label">Total Cost:</span>
                      <span className="value">৳{calculateRouteMetrics(optimizedRoute).totalCost.toFixed(2)}</span>
                    </div>
                    
                    <div className="detail-item">
                      <span className="label">Carbon Emissions:</span>
                      <span className="value">{calculateRouteMetrics(optimizedRoute).totalCarbon.toFixed(2)} kg CO₂</span>
                    </div>
                  </div>
                  
                  <div className="route-actions">
                    <button className="action-btn primary">Select This Route</button>
                    <button className="action-btn secondary">View Alternatives</button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Active Routes Section */}
          <div className="active-routes-section">
            <h2>Active Transportation Routes</h2>
            
            <div className="routes-grid">
              {routes.filter(route => route.status === "active").map(route => {
                const metrics = calculateRouteMetrics(route);
                
                return (
                  <div 
                    key={route.id} 
                    className={`route-card ${selectedRoute?.id === route.id ? 'selected' : ''}`}
                    onClick={() => setSelectedRoute(route)}
                  >
                    <div className="route-header">
                      <h4>{route.from} → {route.to}</h4>
                      <span className="badge active">Active</span>
                    </div>
                    
                    <div className="route-details">
                      <div className="detail-item">
                        <span className="label">Distance:</span>
                        <span className="value">{route.distance} km</span>
                      </div>
                      
                      <div className="detail-item">
                        <span className="label">Current Load:</span>
                        <div className="load-bar">
                          <div 
                            className="load-fill" 
                            style={{ width: `${route.currentLoad}%` }}
                          ></div>
                          <span className="load-text">{route.currentLoad}%</span>
                        </div>
                      </div>
                      
                      <div className="detail-item">
                        <span className="label">Vehicle Type:</span>
                        <span className="value">{route.vehicleType}</span>
                      </div>
                      
                      <div className="detail-item">
                        <span className="label">Total Cost:</span>
                        <span className="value">৳{metrics.totalCost.toFixed(2)}</span>
                      </div>
                      
                      <div className="detail-item">
                        <span className="label">Carbon Emissions:</span>
                        <span className="value">{metrics.totalCarbon.toFixed(2)} kg CO₂</span>
                      </div>
                    </div>
                    
                    <div className="route-actions">
                      <button className="action-btn">Track Vehicle</button>
                      <button className="action-btn">View Details</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Analytics Section */}
          <div className="analytics-section">
            <h2>Transportation Analytics</h2>
            
            <div className="analytics-grid">
              <div className="analytics-card">
                <h3>Total Distance Covered</h3>
                <p className="metric-value">
                  {routes.reduce((sum, route) => sum + (route.status === "active" ? route.distance : 0), 0)} km
                </p>
                <p className="metric-change">+12% from last week</p>
              </div>
              
              <div className="analytics-card">
                <h3>Total Carbon Saved</h3>
                <p className="metric-value">
                  {routes.reduce((sum, route) => sum + (route.status === "active" ? route.distance * route.carbonPerKm : 0), 0).toFixed(2)} kg CO₂
                </p>
                <p className="metric-change">+8% from last week</p>
              </div>
              
              <div className="analytics-card">
                <h3>Average Cost Efficiency</h3>
                <p className="metric-value">
                  ৳{routes.reduce((sum, route) => sum + route.costPerKm, 0) / routes.length.toFixed(2)} /km
                </p>
                <p className="metric-change">-5% from last week</p>
              </div>
              
              <div className="analytics-card">
                <h3>Vehicle Utilization</h3>
                <p className="metric-value">
                  {routes.reduce((sum, route) => sum + route.currentLoad, 0) / routes.length.toFixed(1)}%
                </p>
                <p className="metric-change">+3% from last week</p>
              </div>
            </div>
            
            <div className="carbon-savings-chart">
              <h3>Carbon Emission Savings</h3>
              <div className="chart-container">
                <div className="chart-bar" style={{ height: "80%" }}>
                  <span className="bar-label">80%</span>
                  <span className="bar-title">This Week</span>
                </div>
                <div className="chart-bar" style={{ height: "72%" }}>
                  <span className="bar-label">72%</span>
                  <span className="bar-title">Last Week</span>
                </div>
                <div className="chart-bar" style={{ height: "65%" }}>
                  <span className="bar-label">65%</span>
                  <span className="bar-title">2 Weeks Ago</span>
                </div>
                <div className="chart-bar" style={{ height: "58%" }}>
                  <span className="bar-label">58%</span>
                  <span className="bar-title">3 Weeks Ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransportationPage;