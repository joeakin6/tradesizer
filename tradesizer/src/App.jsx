import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
   
  // Input states
  const [accountBalance, setAccountBalance] = useState("");
  const [riskPercent, setRiskPercent] = useState("");
  const [stopLoss, setStopLoss] = useState("");

  // Calculations
  const riskAmount = accountBalance && riskPercent ? (accountBalance * (riskPercent / 100)) : 0;
  const positionSize = riskAmount && stopLoss ? (riskAmount / stopLoss) : 0;

  // Styling
  const containerStyle = {
    maxWidth: "400px",
    margin: "3rem auto",
    padding: "2rem",
    borderRadius: "10px",
    backgroundColor: "#f4f4f9",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
  };

  const inputStyle = {
    width: "100%",
    padding: "0.5rem",
    marginTop: "0.5rem",
    marginBottom: "1rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "1rem",
  };

  const labelStyle = {
    fontWeight: "bold",
  };

  const resultStyle = {
    backgroundColor: "#fff",
    padding: "1rem",
    borderRadius: "5px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
    marginTop: "1rem",
  };

  const buttonStyle = {
    padding: "0.5rem 1rem",
    fontSize: "1rem",
    marginTop: "1rem",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "#fff",
    cursor: "pointer",
  };

  const resetCalculator = () => {
    setAccountBalance("");
    setRiskPercent("");
    setStopLoss("");
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: "center", color: "#333" }}>TradeSizer</h1>
      <h2 style={{ textAlign: "center", color: "#666", fontWeight: "normal" }}>
        Position Size Calculator
      </h2>

      <div>
        <label style={labelStyle}>Account Balance ($):</label>
        <input
          type="number"
          value={accountBalance}
          onChange={e => setAccountBalance(parseFloat(e.target.value))}
          style={inputStyle}
          placeholder="e.g. 10000"
        />
      </div>

      <div>
        <label style={labelStyle}>Risk %:</label>
        <input
          type="number"
          value={riskPercent}
          onChange={e => setRiskPercent(parseFloat(e.target.value))}
          style={inputStyle}
          placeholder="e.g. 1"
        />
      </div>

      <div>
        <label style={labelStyle}>Stop Loss (pips):</label>
        <input
          type="number"
          value={stopLoss}
          onChange={e => setStopLoss(parseFloat(e.target.value))}
          style={inputStyle}
          placeholder="e.g. 50"
        />
      </div>

      <button onClick={resetCalculator} style={buttonStyle}>
        Reset
      </button>

      <div style={resultStyle}>
        <p>
          <strong>Risk Amount:</strong> ${riskAmount.toFixed(2)}
        </p>
        <p>
          <strong>Position Size:</strong> {positionSize.toFixed(2)} per pip
        </p>
      </div>
    </div>
  );
        
}

export default App
