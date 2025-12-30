import React from "react";

export default function App() {
  return (
    <>
      <div className="header">
        <div className="navbar">
          <div className="logo">EV's</div>
          <ul className="nav-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        <div className="hero">
          <div className="hero-text">
            <h1>Electric Vehicles (EV)</h1>
            <p>Eco-Friendly: Zero tailpipe emissions.</p>
            <p>Running Cost: Electricity is cheaper than fuel.</p>
            <p>Government Support: Incentives, subsidies, and reduced taxes.</p>
            <p>Quiet Operation: Minimal noise pollution.</p>
            <button>Sign up</button>
          </div>
          <div className="Ev-image">
            <img src="/imgs/Ev.png" alt="EV" />
          </div>
        </div>
      </div>

      <div className="info-section">
        <h2>Popular EV's.</h2>
        <div className="info-boxes">
          <div className="box">
            <div className="img-placeholder">
              <img src="/imgs/Ola.webp" />
            </div>
            <p>OLA</p>
          </div>

          <div className="box">
            <div className="img-placeholder">
              <img src="/imgs/Chetak.jpg" />
            </div>
            <p>BAJAJ CHETAK</p>
          </div>

          <div className="box">
            <div className="img-placeholder">
              <img src="/imgs/Tvs.jpeg" />
            </div>
            <p>TVS</p>
          </div>

          <div className="box">
            <div className="img-placeholder">
              <img src="/imgs/Ather.jpg" />
            </div>
            <p>ATHER</p>
          </div>
        </div>
      </div>

      <div className="middle-section">
        <p className="middle">
          EVs represent a revolutionary shift in the automotive industry towards
          cleaner, more sustainable transportation.
        </p>
      </div>

      <div className="down-section">
        <div className="down-box">
          <div className="down-text">
            <h3>Call to action! It’s time!</h3>
            <p>Sign up for more information by clicking that button right over there!</p>
          </div>
          <button>Sign up</button>
        </div>
      </div>

      <div className="footer">
        <p>Copyright @ EV Page - The Odin Project 2025</p>
      </div>
    </>
  );
}
