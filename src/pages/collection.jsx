
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/Marketplace.css';

const Marketplace = () => {
  // Dummy data with all divisions of Bangladesh
  const allSuppliers = [
    /* Dhaka Division */
    { "name": "Jorina Begum", "location": "Uttara Lake, Dhaka", "quantityKg": 130, "pricePerKg": 45, "harvestDate": "2025-08-22", "quality": "High", "status": "Available", "rating": 4.5, "phone": "+8801712345001", "division": "Dhaka" },
    { "name": "Rahim Uddin", "location": "Uttara Lake, Dhaka", "quantityKg": 200, "pricePerKg": 42, "harvestDate": "2025-08-21", "quality": "Medium", "status": "Available", "rating": 4.1, "phone": "+8801712345002", "division": "Dhaka" },
    { "name": "Mokbul Hossain", "location": "Nakhalpara Canal, Dhaka", "quantityKg": 220, "pricePerKg": 43, "harvestDate": "2025-08-20", "quality": "Medium", "status": "Available", "rating": 4.0, "phone": "+8801712345003", "division": "Dhaka" },
    { "name": "Karim Sheikh", "location": "Buriganga River, Dhaka", "quantityKg": 300, "pricePerKg": 40, "harvestDate": "2025-08-19", "quality": "Medium", "status": "Available", "rating": 4.2, "phone": "+8801712345004", "division": "Dhaka" },
    { "name": "Fatema Begum", "location": "Buriganga River, Dhaka", "quantityKg": 180, "pricePerKg": 41, "harvestDate": "2025-08-21", "quality": "High", "status": "Available", "rating": 4.4, "phone": "+8801712345005", "division": "Dhaka" },
    { "name": "Nasir Uddin", "location": "Gazipur Lake, Gazipur", "quantityKg": 210, "pricePerKg": 44, "harvestDate": "2025-08-18", "quality": "High", "status": "Available", "rating": 4.6, "phone": "+8801712345006", "division": "Dhaka" },
    { "name": "Amena Khatun", "location": "Turag River, Narsingdi", "quantityKg": 190, "pricePerKg": 42, "harvestDate": "2025-08-20", "quality": "Medium", "status": "Available", "rating": 4.1, "phone": "+8801712345007", "division": "Dhaka" },

    /* Sylhet Division */
    { "name": "Rashida Akter", "location": "Ratargul Swamp Forest, Sylhet", "quantityKg": 120, "pricePerKg": 48, "harvestDate": "2025-08-21", "quality": "High", "status": "Available", "rating": 4.8, "phone": "+8801712345008", "division": "Sylhet" },
    { "name": "Babul Mia", "location": "Ratargul Swamp Forest, Sylhet", "quantityKg": 210, "pricePerKg": 45, "harvestDate": "2025-08-19", "quality": "Medium", "status": "Available", "rating": 4.2, "phone": "+8801712345009", "division": "Sylhet" },
    { "name": "Sohel Rana", "location": "Tanguar Haor, Sunamganj", "quantityKg": 350, "pricePerKg": 42, "harvestDate": "2025-08-20", "quality": "High", "status": "Available", "rating": 4.7, "phone": "+8801712345010", "division": "Sylhet" },
    { "name": "Nurjahan Begum", "location": "Tanguar Haor, Sunamganj", "quantityKg": 170, "pricePerKg": 44, "harvestDate": "2025-08-22", "quality": "Medium", "status": "Available", "rating": 4.4, "phone": "+8801712345011", "division": "Sylhet" },

    /* Chittagong Division */
    { "name": "Monowara Begum", "location": "Karnaphuli River, Chittagong", "quantityKg": 200, "pricePerKg": 41, "harvestDate": "2025-08-21", "quality": "High", "status": "Available", "rating": 4.3, "phone": "+8801712345014", "division": "Chittagong" },
    { "name": "Shafiqul Islam", "location": "Karnaphuli River, Chittagong", "quantityKg": 320, "pricePerKg": 40, "harvestDate": "2025-08-22", "quality": "Medium", "status": "Available", "rating": 4.0, "phone": "+8801712345015", "division": "Chittagong" },
    { "name": "Anwara Khatun", "location": "Foy's Lake, Chittagong", "quantityKg": 100, "pricePerKg": 49, "harvestDate": "2025-08-19", "quality": "High", "status": "Available", "rating": 4.7, "phone": "+8801712345016", "division": "Chittagong" },

    /* Barisal Division */
    { "name": "Abdul Malek", "location": "Kirtonkhola River, Barisal", "quantityKg": 180, "pricePerKg": 43, "harvestDate": "2025-08-20", "quality": "Medium", "status": "Available", "rating": 4.2, "phone": "+8801712345017", "division": "Barisal" },
    { "name": "Sufia Khatun", "location": "Kirtipasha Canal, Barisal", "quantityKg": 220, "pricePerKg": 42, "harvestDate": "2025-08-19", "quality": "High", "status": "Available", "rating": 4.5, "phone": "+8801712345018", "division": "Barisal" },
    { "name": "Jamal Hossain", "location": "Bishkhali River, Patuakhali", "quantityKg": 250, "pricePerKg": 41, "harvestDate": "2025-08-21", "quality": "Medium", "status": "Available", "rating": 4.1, "phone": "+8801712345019", "division": "Barisal" },

    /* Rajshahi Division */
    { "name": "Roushan Ali", "location": "Padma River, Rajshahi", "quantityKg": 300, "pricePerKg": 39, "harvestDate": "2025-08-18", "quality": "Medium", "status": "Available", "rating": 4.0, "phone": "+8801712345020", "division": "Rajshahi" },
    { "name": "Nargis Begum", "location": "Mahananda River, Chapai Nawabganj", "quantityKg": 150, "pricePerKg": 44, "harvestDate": "2025-08-22", "quality": "High", "status": "Available", "rating": 4.6, "phone": "+8801712345021", "division": "Rajshahi" },
    { "name": "Alamgir Hossain", "location": "Atrai River, Naogaon", "quantityKg": 280, "pricePerKg": 40, "harvestDate": "2025-08-20", "quality": "Medium", "status": "Available", "rating": 4.3, "phone": "+8801712345022", "division": "Rajshahi" },

    /* Rangpur Division */
    { "name": "Shahinur Rahman", "location": "Teesta River, Rangpur", "quantityKg": 190, "pricePerKg": 42, "harvestDate": "2025-08-19", "quality": "Medium", "status": "Available", "rating": 4.2, "phone": "+8801712345023", "division": "Rangpur" },
    { "name": "Jahanara Begum", "location": "Dharla River, Kurigram", "quantityKg": 170, "pricePerKg": 43, "harvestDate": "2025-08-21", "quality": "High", "status": "Available", "rating": 4.4, "phone": "+8801712345024", "division": "Rangpur" },
    { "name": "Mizanur Rahman", "location": "Tista Barrage, Lalmonirhat", "quantityKg": 210, "pricePerKg": 41, "harvestDate": "2025-08-20", "quality": "Medium", "status": "Available", "rating": 4.1, "phone": "+8801712345025", "division": "Rangpur" },

    /* Khulna Division */
    { "name": "Abul Kalam", "location": "Rupsha River, Khulna", "quantityKg": 230, "pricePerKg": 40, "harvestDate": "2025-08-18", "quality": "Medium", "status": "Available", "rating": 4.0, "phone": "+8801712345026", "division": "Khulna" },
    { "name": "Rina Akter", "location": "Mongla Port, Bagerhat", "quantityKg": 180, "pricePerKg": 44, "harvestDate": "2025-08-22", "quality": "High", "status": "Available", "rating": 4.5, "phone": "+8801712345027", "division": "Khulna" },
    { "name": "Sirajul Islam", "location": "Bhairab River, Jessore", "quantityKg": 260, "pricePerKg": 39, "harvestDate": "2025-08-19", "quality": "Medium", "status": "Available", "rating": 4.2, "phone": "+8801712345028", "division": "Khulna" },

    /* Mymensingh Division */
    { "name": "Taslima Begum", "location": "Old Brahmaputra, Mymensingh", "quantityKg": 140, "pricePerKg": 45, "harvestDate": "2025-08-21", "quality": "High", "status": "Available", "rating": 4.6, "phone": "+8801712345029", "division": "Mymensingh" },
    { "name": "Faruk Ahmed", "location": "Kangsha River, Netrokona", "quantityKg": 200, "pricePerKg": 42, "harvestDate": "2025-08-20", "quality": "Medium", "status": "Available", "rating": 4.1, "phone": "+8801712345030", "division": "Mymensingh" },
    { "name": "Nurul Amin", "location": "Baluhar Bill, Sherpur", "quantityKg": 160, "pricePerKg": 43, "harvestDate": "2025-08-22", "quality": "Medium", "status": "Available", "rating": 4.3, "phone": "+8801712345031", "division": "Mymensingh" }
  ];

  const [selectedDivision, setSelectedDivision] = useState('All');
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [showCartModal, setShowCartModal] = useState(false);

  // Division filtering
  const divisions = ['All', 'Dhaka', 'Sylhet', 'Chittagong', 'Barisal', 'Rajshahi', 'Rangpur', 'Khulna', 'Mymensingh'];
  
  // Filtered supplier list
  const filteredSuppliers = allSuppliers.filter(supplier => {
    const matchesDivision = selectedDivision === 'All' || supplier.division === selectedDivision;
    const matchesSearch = supplier.location.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         supplier.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDivision && matchesSearch;
  });

  // Add to cart
  const addToCart = (supplier, quantity) => {
    const existingItem = cart.find(item => item.supplier.phone === supplier.phone);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.supplier.phone === supplier.phone 
          ? { ...item, quantity: item.quantity + quantity } 
          : item
      ));
    } else {
      setCart([...cart, { supplier, quantity }]);
    }
    
    // Stock update (for demo)
    alert(`${quantity} kg from ${supplier.name} has been added to cart!`);
  };

  // Remove from cart
  const removeFromCart = (phone) => {
    setCart(cart.filter(item => item.supplier.phone !== phone));
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Total price calculation
  const totalPrice = cart.reduce((total, item) => {
    return total + (item.supplier.pricePerKg * item.quantity);
  }, 0);

  // Division coordinates for the map (approximate positions)
  const divisionCoordinates = {
    Dhaka: { x: 62, y: 42 },
    Sylhet: { x: 75, y: 30 },
    Chittagong: { x: 80, y: 60 },
    Barisal: { x: 52, y: 70 },
    Rajshahi: { x: 35, y: 35 },
    Rangpur: { x: 35, y: 15 },
    Khulna: { x: 40, y: 65 },
    Mymensingh: { x: 60, y: 30 }
  };

  return (
    <div className="marketplace-page">
      {/* Header section */}
      <header className="marketplace-header">
        <Link to="/" className="back-button">
          &larr; Back
        </Link>
        <h1>Water Hyacinth Marketplace</h1>
        <p>Buy water hyacinth directly from various locations across Bangladesh</p>
      </header>

      {/* Search and filter section - Sticky */}
      <div className="filter-section sticky">
        <div className="search-box">
          <input 
            type="text" 
            placeholder="Search by location or supplier name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>
        
        <div className="division-filters">
          <div className="division-scroll-pane">
            {divisions.map(division => (
              <button 
                key={division}
                className={`division-btn ${selectedDivision === division ? 'active' : ''}`}
                onClick={() => setSelectedDivision(division)}
              >
                {division}
              </button>
            ))}
          </div>
        </div>

        {/* Cart button */}
        <button className="view-cart-btn" onClick={() => setShowCartModal(true)}>
          🛒 View Cart ({cart.length})
        </button>
      </div>

      {/* Main content */}
      <div className="marketplace-content">
        {/* Map section */}
        <div className="map-section">
          <h2>Interactive Map</h2>
          <div className="interactive-map">
            <div className="bangladesh-map-realistic">
              {/* Realistic Bangladesh map with divisions */}
              <div className="division-boundary dhaka">
                <div className="division-name">Dhaka</div>
              </div>
              <div className="division-boundary sylhet">
                <div className="division-name">Sylhet</div>
              </div>
              <div className="division-boundary chittagong">
                <div className="division-name">Chittagong</div>
              </div>
              <div className="division-boundary barisal">
                <div className="division-name">Barisal</div>
              </div>
              <div className="division-boundary rajshahi">
                <div className="division-name">Rajshahi</div>
              </div>
              <div className="division-boundary rangpur">
                <div className="division-name">Rangpur</div>
              </div>
              <div className="division-boundary khulna">
                <div className="division-name">Khulna</div>
              </div>
              <div className="division-boundary mymensingh">
                <div className="division-name">Mymensingh</div>
              </div>
              
              {/* Map points */}
              <div className="map-points">
                {filteredSuppliers.map((supplier, index) => {
                  const baseCoords = divisionCoordinates[supplier.division];
                  const x = baseCoords.x + (Math.random() * 10 - 5);
                  const y = baseCoords.y + (Math.random() * 10 - 5);
                  
                  return (
                    <div 
                      key={index} 
                      className={`map-point ${hoveredPoint === index ? 'hovered' : ''}`}
                      style={{
                        left: `${x}%`,
                        top: `${y}%`
                      }}
                      title={`${supplier.location} - ${supplier.quantityKg} kg`}
                      onMouseEnter={() => setHoveredPoint(index)}
                      onMouseLeave={() => setHoveredPoint(null)}
                    >
                      <div className="water-hyacinth-icon">🌿</div>
                      <div className="point-tooltip">
                        <strong>{supplier.name}</strong><br />
                        {supplier.location}<br />
                        {supplier.quantityKg} kg available<br />
                        ৳{supplier.pricePerKg}/kg
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <p className="map-caption">Bangladesh Map - {selectedDivision === 'All' ? 'All Divisions' : `${selectedDivision} Division`}</p>
          </div>
        </div>

        {/* Suppliers list */}
        <div className="suppliers-section">
          <h2>{selectedDivision === 'All' ? 'All Suppliers' : `${selectedDivision} Division Suppliers`}</h2>
          
          <div className="suppliers-grid">
            {filteredSuppliers.map(supplier => (
              <div key={supplier.phone} className="supplier-card">
                <div className="supplier-header">
                  <h3>{supplier.name}</h3>
                  <span className={`quality-badge ${supplier.quality.toLowerCase()}`}>{supplier.quality}</span>
                </div>
                
                <div className="supplier-details">
                  <p className="location">📍 {supplier.location}</p>
                  <p className="quantity">Quantity: {supplier.quantityKg} kg</p>
                  <p className="price">Price: ৳{supplier.pricePerKg}/kg</p>
                  <p className="harvest-date">Harvest Date: {supplier.harvestDate}</p>
                  <p className="rating">⭐ {supplier.rating}</p>
                </div>
                
                <div className="supplier-actions">
                  <div className="quantity-selector">
                    <label htmlFor={`quantity-${supplier.phone}`}>Select kg:</label>
                    <input 
                      type="number" 
                      id={`quantity-${supplier.phone}`}
                      min="1" 
                      max={supplier.quantityKg} 
                      defaultValue="1" 
                    />
                  </div>
                  
                  <button 
                    className="add-to-cart-btn"
                    onClick={() => {
                      const quantity = parseInt(document.getElementById(`quantity-${supplier.phone}`).value) || 1;
                      addToCart(supplier, quantity);
                    }}
                  >
                    🛒 Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Modal */}
      {showCartModal && (
        <div className="modal-overlay">
          <div className="cart-modal">
            <div className="modal-header">
              <h3>Your Cart ({cart.length} items)</h3>
              <button className="close-modal" onClick={() => setShowCartModal(false)}>×</button>
            </div>
            
            <div className="modal-content">
              {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty</p>
              ) : (
                <div className="cart-items">
                  {cart.map((item, index) => (
                    <div key={index} className="cart-item">
                      <div className="item-details">
                        <h4>{item.supplier.name}</h4>
                        <p>{item.quantity} kg × ৳{item.supplier.pricePerKg}</p>
                        <p className="item-location">{item.supplier.location}</p>
                      </div>
                      <div className="item-total">
                        ৳{item.quantity * item.supplier.pricePerKg}
                      </div>
                      <button 
                        className="remove-item-btn"
                        onClick={() => removeFromCart(item.supplier.phone)}
                      >
                        ❌
                      </button>
                    </div>
                  ))}
                </div>
              )}
              
              <div className="cart-total">
                <h4>Total: ৳{totalPrice}</h4>
                
                {cart.length > 0 && (
                  <div className="payment-options">
                    <h5>Select Payment Method:</h5>
                    <div className="payment-buttons">
                      <button className="payment-btn bKash">bKash</button>
                      <button className="payment-btn nagad">Nagad</button>
                      <button className="payment-btn bank">Bank Card</button>
                      <button className="payment-btn cash">Cash on Delivery</button>
                    </div>
                  </div>
                )}
                
                <div className="modal-actions">
                  {cart.length > 0 && (
                    <button className="clear-cart-btn" onClick={clearCart}>
                      Clear Cart
                    </button>
                  )}
                  <button className="continue-shopping" onClick={() => setShowCartModal(false)}>
                    Continue Shopping
                  </button>
                  {cart.length > 0 && (
                    <button className="checkout-btn">Proceed to Checkout</button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Marketplace;