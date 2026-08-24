import React, { useState, useEffect } from "react";
import "./App.css";

const QUICK_CHIPS = [
  { label: "All Zones", query: "" },
  { label: "Koramangala", query: "Koramangala" },
  { label: "Indiranagar", query: "Indiranagar" },
  { label: "Whitefield", query: "Whitefield" },
  { label: "HSR Layout", query: "HSR Layout" },
  { label: "Electronic City", query: "Electronic City" },
  { label: "Jayanagar", query: "Jayanagar" },
  { label: "Yelahanka", query: "Yelahanka" },
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [copiedPincode, setCopiedPincode] = useState(null);


  useEffect(() => {
    const trimmed = searchTerm.trim();
    if (!trimmed) {
      setResults([]);
      setHasSearched(false);
      setLoading(false);
      return;
    }

    const debounceTimer = setTimeout(async () => {
      setLoading(true);
      setHasSearched(true);
      try {
        
        const res = await fetch(
          `http://localhost:5001/api/pincodes?q=${encodeURIComponent(trimmed)}`,
        );
        const data = await res.json();
        setResults(data.data || []);
      } catch (err) {
        console.error("Fetch error:", err);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchTerm]);

  const handleCopy = (pincode) => {
    navigator.clipboard.writeText(pincode);
    setCopiedPincode(pincode);
    setTimeout(() => setCopiedPincode(null), 2000);
  };

  return (
    <div className="app-shell">
    
      <div className="glow-orb orb-primary" aria-hidden="true"></div>
      <div className="glow-orb orb-secondary" aria-hidden="true"></div>

      
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <div className="brand-badge-icon">📍</div>
            <div className="brand-text-group">
              <span className="brand-name">BLR Postal</span>
              <span className="brand-subtag">Directory 2026</span>
            </div>
          </div>

          <div className="nav-status">
            <span className="status-indicator-dot"></span>
            <span className="status-text">Real-time Bengaluru Registry</span>
          </div>
        </div>
      </nav>

      
      <header className="hero-section">
        <div className="hero-container">
          <div className="hero-pill-badge">
            <span className="pin-symbol">📍</span>
            <span>BENGALURU POSTAL DIRECTORY</span>
          </div>

          <h1 className="hero-headline">
            Find Any Pincode in{" "}
            <span className="gradient-highlight">Bengaluru</span>
          </h1>

          <p className="hero-description">
            Search verified postal divisions, beat boundaries, and pin codes
            across Bengaluru Urban by entering an area or 6-digit postal code.
          </p>

         
          <div className="search-bar-wrapper">
            <div className="search-input-shell">
              <span className="search-symbol" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </span>

              <input
                type="text"
                className="search-field"
                placeholder="Search by 6-digit Pincode or Area..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />

              {loading && (
                <div className="spinner-ring" aria-label="Loading"></div>
              )}

              {searchTerm && !loading && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

           
            <div className="trending-chips-tray">
              <span className="trending-label">Trending Zones:</span>
              <div className="chips-flex-wrap">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    className={`trend-chip ${searchTerm === chip.query ? "chip-selected" : ""}`}
                    onClick={() => setSearchTerm(chip.query)}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

     
      <main className="main-content-layout">
        <div className="results-container">
          {loading && (
            <div className="state-panel loading-panel">
              <div className="loading-orbit"></div>
              <h3>Searching Bengaluru Postal Records</h3>
              <p>Locating verified dispatch offices and post boxes...</p>
            </div>
          )}

          {!loading && hasSearched && results.length === 0 && (
            <div className="state-panel empty-panel">
              <div className="empty-state-art">📭</div>
              <h3 className="empty-title">No postal results found</h3>
              <p className="empty-desc">
                We couldn't find any postal stations matching{" "}
                <strong>"{searchTerm}"</strong> in Bengaluru Urban.
              </p>
              <div className="empty-tips">
                <span>
                  Tip: Double check for typos, try popular areas like{" "}
                  <em>Indiranagar</em>, or enter a 6-digit PIN like{" "}
                  <em>560001</em>.
                </span>
              </div>
            </div>
          )}

          {!loading && results.length > 0 && (
            <>
              <div className="results-meta-header">
                <p className="meta-count-text">
                  Showing <strong>{results.length}</strong> matching location
                  {results.length > 1 ? "s" : ""} in Bengaluru Urban
                </p>
                <span className="meta-badge-tag">Live API Verified</span>
              </div>

              <div className="cards-bento-grid">
                {results.map((item, idx) => (
                  <article
                    key={`${item.pincode}-${idx}`}
                    className="postal-result-card"
                  >
                    <div className="card-top-bar">
                      <span className="pincode-number-badge">
                        {item.pincode}
                      </span>
                      <span
                        className={`delivery-indicator-badge ${item.deliveryStatus === "Delivery" ? "status-delivery-ok" : "status-non-delivery"}`}
                      >
                        {item.deliveryStatus === "Delivery"
                          ? "● Delivery Office"
                          : "○ Non-Delivery"}
                      </span>
                    </div>

                    <h2 className="postal-area-name">{item.area}</h2>

                    <div className="postal-metadata-table">
                      <div className="meta-detail-row">
                        <span className="detail-name">Division</span>
                        <span className="detail-data">
                          {item.division || "Bangalore HQ"}
                        </span>
                      </div>
                      <div className="meta-detail-row">
                        <span className="detail-name">District</span>
                        <span className="detail-data">
                          {item.district || "Bengaluru Urban"}
                        </span>
                      </div>
                      <div className="meta-detail-row">
                        <span className="detail-name">State / Circle</span>
                        <span className="detail-data">
                          {item.circle || item.state || "Karnataka"}
                        </span>
                      </div>
                    </div>

                    <div className="card-footer-actions">
                      <button
                        type="button"
                        className={`action-btn copy-pincode-btn ${copiedPincode === item.pincode ? "btn-copied" : ""}`}
                        onClick={() => handleCopy(item.pincode)}
                      >
                        {copiedPincode === item.pincode
                          ? "✓ Copied to Clipboard"
                          : "📋 Copy Pincode"}
                      </button>

                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.area + ", Bangalore " + item.pincode)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="action-btn map-external-link"
                      >
                        🗺️ Map
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {!hasSearched && !loading && (
            <div className="initial-explore-deck">
              <div
                className="explore-card"
                onClick={() => setSearchTerm("560001")}
              >
                <div className="explore-icon-box">🏛️</div>
                <h4>Bangalore Central</h4>
                <p>PIN 560001 • MG Road, Brigade Road, Ashok Nagar</p>
              </div>

              <div
                className="explore-card"
                onClick={() => setSearchTerm("560034")}
              >
                <div className="explore-icon-box">🚀</div>
                <h4>Startups & Tech Corridor</h4>
                <p>PIN 560034 • Koramangala 1st-8th Block, Madiwala</p>
              </div>

              <div
                className="explore-card"
                onClick={() => setSearchTerm("560066")}
              >
                <div className="explore-icon-box">🏢</div>
                <h4>IT Corridors & Suburbs</h4>
                <p>PIN 560066 • Whitefield, ITPL, Kadugodi</p>
              </div>
            </div>
          )}
        </div>
      </main>

     
      <footer className="portal-footer">
        <p>Bangalore Pincode Explorer • Real-Time Postal Index Directory</p>
      </footer>
    </div>
  );
}

export default App;
