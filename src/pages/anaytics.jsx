import React, { useState } from "react";
import "../../styles/analytics.css";

const AnalyticsPage = () => {
  // State for input values
  const [inputs, setInputs] = useState({
    biomassAmount: 100,
    moistureContent: 70,
    reactionTemperature: 200,
    reactionTime: 6,
    phValue: 7,
    catalystType: "None",
  });

  // State for manual input mode
  const [manualInput, setManualInput] = useState({
    biomassAmount: "",
    moistureContent: "",
    reactionTemperature: "",
    reactionTime: "",
    phValue: "",
    catalystType: "None",
  });

  // State for input mode (slider or manual)
  const [inputMode, setInputMode] = useState("slider");

  // State for prediction results
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  // Available catalyst options
  const catalystOptions = [
    "None",
    "Citric Acid",
    "Formic Acid",
    "Calcium Oxide",
    "Iron Chloride",
  ];

  // Handle input changes for sliders
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: name === "catalystType" ? value : parseFloat(value),
    }));
  };

  // Handle manual input changes
  const handleManualInputChange = (e) => {
    const { name, value } = e.target;
    setManualInput((prev) => ({
      ...prev,
      [name]: name === "catalystType" ? value : value,
    }));
  };

  // Apply manual inputs to sliders
  const applyManualInputs = () => {
    const newInputs = { ...inputs };
    let hasError = false;

    Object.keys(manualInput).forEach((key) => {
      if (key !== "catalystType" && manualInput[key] !== "") {
        const numValue = parseFloat(manualInput[key]);
        if (!isNaN(numValue)) {
          newInputs[key] = numValue;
        } else {
          hasError = true;
          alert(`Invalid value for ${key}`);
        }
      } else if (key === "catalystType") {
        newInputs[key] = manualInput[key];
      }
    });

    if (!hasError) {
      setInputs(newInputs);
      setInputMode("slider");
    }
  };

  // Simulate prediction calculation
  const calculatePrediction = () => {
    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      // These are simplified calculations based on typical HTC relationships
      const biomassDry =
        inputs.biomassAmount * (1 - inputs.moistureContent / 100);

      // Calculate yields based on typical HTC conversion rates
      const baseYield = 0.5;
      const tempEffect = 0.002 * (inputs.reactionTemperature - 180);
      const phEffect = -0.01 * (inputs.phValue - 5);
      const catalystEffect = inputs.catalystType !== "None" ? 0.1 : 0;

      const hydrocharYield =
        biomassDry * (baseYield + tempEffect + phEffect + catalystEffect);
      const liquidYield = biomassDry * (0.3 + 0.001 * inputs.moistureContent);
      const gasYield =
        biomassDry * (0.05 + 0.0005 * inputs.reactionTemperature);

      // Calculate energy content (typical range 20-30 MJ/kg for hydrochar)
      const energyContent = 22 + 0.04 * (inputs.reactionTemperature - 180);

      // Calculate equivalents
      const coalEquivalent = hydrocharYield * (energyContent / 24); // 24 MJ/kg for coal
      const dieselEquivalent = hydrocharYield * (energyContent / 36); // 36 MJ/L for diesel

      setPrediction({
        hydrocharYield: Math.max(0, hydrocharYield.toFixed(2)),
        liquidByProduct: Math.max(0, liquidYield.toFixed(2)),
        gasYield: Math.max(0, gasYield.toFixed(2)),
        energyContent: energyContent.toFixed(2),
        coalEquivalent: coalEquivalent.toFixed(2),
        dieselEquivalent: dieselEquivalent.toFixed(2),
        processEfficiency: ((hydrocharYield / biomassDry) * 100).toFixed(1),
      });

      setLoading(false);
    }, 1500);
  };

  // Generate recommendations based on inputs
  const getRecommendations = () => {
    const recommendations = [];

    if (inputs.reactionTemperature < 210) {
      recommendations.push({
        icon: "🔥",
        title: "Increase Temperature",
        description:
          "Increasing temperature to 210-220°C could improve hydrochar yield by 10-15%.",
        priority: "high",
      });
    }

    if (inputs.catalystType === "None") {
      recommendations.push({
        icon: "⚗️",
        title: "Add Catalyst",
        description:
          "Using citric acid catalyst could increase yield by 8-12% and improve energy content.",
        priority: "medium",
      });
    }

    if (inputs.moistureContent > 75) {
      recommendations.push({
        icon: "💧",
        title: "Reduce Moisture",
        description:
          "Moisture content above 75% reduces process efficiency. Consider pre-drying.",
        priority: "medium",
      });
    } else if (inputs.moistureContent < 60) {
      recommendations.push({
        icon: "💧",
        title: "Increase Moisture",
        description:
          "Moisture content below 60% may hinder the hydrothermal process.",
        priority: "low",
      });
    }

    if (inputs.reactionTime < 4) {
      recommendations.push({
        icon: "⏱️",
        title: "Extend Reaction Time",
        description:
          "Reaction time under 4 hours may result in incomplete carbonization.",
        priority: "high",
      });
    }

    // Add a positive recommendation if everything looks good
    if (recommendations.length === 0) {
      recommendations.push({
        icon: "✅",
        title: "Optimal Parameters",
        description:
          "Your current parameters are well-optimized for maximum hydrochar yield and quality.",
        priority: "positive",
      });
    }

    return recommendations;
  };

  return (
    <div className="analytics-page">
      <div className="container">
       <button className="back-button" onClick={() => window.history.back()}>
      ← Back
    </button>

        <h1>HTC Process Analytics & Prediction</h1>
        <p className="page-description">
          Predict the outputs of hydrothermal carbonization based on your input
          parameters. This prototype estimates yields with simplified formulas
          based on typical HTC relationships.
        </p>

        <div className="input-mode-toggle">
          <button
            className={inputMode === "slider" ? "active" : ""}
            onClick={() => setInputMode("slider")}
          >
            📊 Slider Input
          </button>
          <button
            className={inputMode === "manual" ? "active" : ""}
            onClick={() => setInputMode("manual")}
          >
            ⌨️ Manual Input
          </button>
        </div>

        <div className="analytics-content">
          {/* Input Section */}
          <div className="input-section">
            <h2>Process Input Parameters</h2>

            {inputMode === "slider" ? (
              <div className="input-grid">
                <div className="input-card">
                  <div className="input-icon">🌿</div>
                  <label htmlFor="biomassAmount">
                    Biomass Amount (kg dry hyacinth)
                  </label>
                  <input
                    type="range"
                    id="biomassAmount"
                    name="biomassAmount"
                    min="10"
                    max="500"
                    value={inputs.biomassAmount}
                    onChange={handleInputChange}
                  />
                  <div className="input-value-container">
                    <span className="input-value">
                      {inputs.biomassAmount} kg
                    </span>
                    <button
                      className="edit-value-btn"
                      onClick={() => {
                        setManualInput((prev) => ({
                          ...prev,
                          biomassAmount: inputs.biomassAmount,
                        }));
                        setInputMode("manual");
                      }}
                    >
                      Edit
                    </button>
                  </div>
                </div>

                <div className="input-card">
                  <div className="input-icon">💧</div>
                  <label htmlFor="moistureContent">Moisture Content (%)</label>
                  <input
                    type="range"
                    id="moistureContent"
                    name="moistureContent"
                    min="0"
                    max="90"
                    value={inputs.moistureContent}
                    onChange={handleInputChange}
                  />
                  <div className="input-value-container">
                    <span className="input-value">
                      {inputs.moistureContent}%
                    </span>
                    <button
                      className="edit-value-btn"
                      onClick={() => {
                        setManualInput((prev) => ({
                          ...prev,
                          moistureContent: inputs.moistureContent,
                        }));
                        setInputMode("manual");
                      }}
                    >
                      Edit
                    </button>
                  </div>
                </div>

                <div className="input-card">
                  <div className="input-icon">🔥</div>
                  <label htmlFor="reactionTemperature">
                    Reaction Temperature (°C)
                  </label>
                  <input
                    type="range"
                    id="reactionTemperature"
                    name="reactionTemperature"
                    min="180"
                    max="250"
                    value={inputs.reactionTemperature}
                    onChange={handleInputChange}
                  />
                  <div className="input-value-container">
                    <span className="input-value">
                      {inputs.reactionTemperature}°C
                    </span>
                    <button
                      className="edit-value-btn"
                      onClick={() => {
                        setManualInput((prev) => ({
                          ...prev,
                          reactionTemperature: inputs.reactionTemperature,
                        }));
                        setInputMode("manual");
                      }}
                    >
                      Edit
                    </button>
                  </div>
                </div>

                <div className="input-card">
                  <div className="input-icon">⏱️</div>
                  <label htmlFor="reactionTime">Reaction Time (hours)</label>
                  <input
                    type="range"
                    id="reactionTime"
                    name="reactionTime"
                    min="1"
                    max="12"
                    value={inputs.reactionTime}
                    onChange={handleInputChange}
                  />
                  <div className="input-value-container">
                    <span className="input-value">
                      {inputs.reactionTime} hours
                    </span>
                    <button
                      className="edit-value-btn"
                      onClick={() => {
                        setManualInput((prev) => ({
                          ...prev,
                          reactionTime: inputs.reactionTime,
                        }));
                        setInputMode("manual");
                      }}
                    >
                      Edit
                    </button>
                  </div>
                </div>

                <div className="input-card">
                  <div className="input-icon">🧪</div>
                  <label htmlFor="phValue">pH Value</label>
                  <input
                    type="range"
                    id="phValue"
                    name="phValue"
                    min="3"
                    max="9"
                    step="0.5"
                    value={inputs.phValue}
                    onChange={handleInputChange}
                  />
                  <div className="input-value-container">
                    <span className="input-value">{inputs.phValue}</span>
                    <button
                      className="edit-value-btn"
                      onClick={() => {
                        setManualInput((prev) => ({
                          ...prev,
                          phValue: inputs.phValue,
                        }));
                        setInputMode("manual");
                      }}
                    >
                      Edit
                    </button>
                  </div>
                </div>

                <div className="input-card">
                  <div className="input-icon">⚗️</div>
                  <label htmlFor="catalystType">Catalyst Type</label>
                  <select
                    id="catalystType"
                    name="catalystType"
                    value={inputs.catalystType}
                    onChange={handleInputChange}
                  >
                    {catalystOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ) : (
              <div className="manual-input-grid">
                <div className="input-card">
                  <div className="input-icon">🌿</div>
                  <label htmlFor="manualBiomass">
                    Biomass Amount (kg dry hyacinth)
                  </label>
                  <input
                    type="number"
                    id="manualBiomass"
                    name="biomassAmount"
                    min="10"
                    max="500"
                    value={manualInput.biomassAmount}
                    onChange={handleManualInputChange}
                    placeholder="Enter value (10-500)"
                  />
                </div>

                <div className="input-card">
                  <div className="input-icon">💧</div>
                  <label htmlFor="manualMoisture">Moisture Content (%)</label>
                  <input
                    type="number"
                    id="manualMoisture"
                    name="moistureContent"
                    min="0"
                    max="90"
                    value={manualInput.moistureContent}
                    onChange={handleManualInputChange}
                    placeholder="Enter value (0-90)"
                  />
                </div>

                <div className="input-card">
                  <div className="input-icon">🔥</div>
                  <label htmlFor="manualTemperature">
                    Reaction Temperature (°C)
                  </label>
                  <input
                    type="number"
                    id="manualTemperature"
                    name="reactionTemperature"
                    min="180"
                    max="250"
                    value={manualInput.reactionTemperature}
                    onChange={handleManualInputChange}
                    placeholder="Enter value (180-250)"
                  />
                </div>

                <div className="input-card">
                  <div className="input-icon">⏱️</div>
                  <label htmlFor="manualTime">Reaction Time (hours)</label>
                  <input
                    type="number"
                    id="manualTime"
                    name="reactionTime"
                    min="1"
                    max="12"
                    value={manualInput.reactionTime}
                    onChange={handleManualInputChange}
                    placeholder="Enter value (1-12)"
                  />
                </div>

                <div className="input-card">
                  <div className="input-icon">🧪</div>
                  <label htmlFor="manualPH">pH Value</label>
                  <input
                    type="number"
                    id="manualPH"
                    name="phValue"
                    min="3"
                    max="9"
                    step="0.5"
                    value={manualInput.phValue}
                    onChange={handleManualInputChange}
                    placeholder="Enter value (3-9)"
                  />
                </div>

                <div className="input-card">
                  <div className="input-icon">⚗️</div>
                  <label htmlFor="manualCatalyst">Catalyst Type</label>
                  <select
                    id="manualCatalyst"
                    name="catalystType"
                    value={manualInput.catalystType}
                    onChange={handleManualInputChange}
                  >
                    {catalystOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="manual-actions">
                  <button
                    className="apply-manual-btn"
                    onClick={applyManualInputs}
                  >
                    Apply Values
                  </button>
                  <button
                    className="cancel-manual-btn"
                    onClick={() => setInputMode("slider")}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <button
              className="predict-button"
              onClick={calculatePrediction}
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="button-spinner"></div>
                  Calculating Predictions...
                </>
              ) : (
                "Predict Outputs"
              )}
            </button>
          </div>

          {/* Output Section */}
          <div className="output-section">
            <h2>Predicted Outputs</h2>

            {loading ? (
              <div className="loading-animation">
                <div className="ai-thinking">
                  <div className="brain-icon">🧠</div>
                  <div className="thinking-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
                <p>Calculating estimated outputs...</p>
              </div>
            ) : prediction ? (
              <>
                <div className="output-grid">
                  <div className="output-card">
                    <div className="output-icon">⚫</div>
                    <h3>Hydrochar Yield</h3>
                    <p className="output-value">
                      {prediction.hydrocharYield} kg
                    </p>
                    <p className="output-description">Solid biofuel product</p>
                    <div className="efficiency-badge">
                      {prediction.processEfficiency}% Efficiency
                    </div>
                  </div>

                  <div className="output-card">
                    <div className="output-icon">💧</div>
                    <h3>Liquid By-product</h3>
                    <p className="output-value">
                      {prediction.liquidByProduct} L
                    </p>
                    <p className="output-description">
                      Process water with nutrients
                    </p>
                  </div>

                  <div className="output-card">
                    <div className="output-icon">💨</div>
                    <h3>Gas Yield</h3>
                    <p className="output-value">{prediction.gasYield} m³</p>
                    <p className="output-description">Mostly CO₂</p>
                  </div>

                  <div className="output-card">
                    <div className="output-icon">⚡</div>
                    <h3>Energy Content</h3>
                    <p className="output-value">
                      {prediction.energyContent} MJ/kg
                    </p>
                    <p className="output-description">Of hydrochar</p>
                  </div>

                  <div className="output-card highlight">
                    <div className="output-icon">🪨</div>
                    <h3>Coal Equivalent</h3>
                    <p className="output-value">
                      {prediction.coalEquivalent} kg
                    </p>
                    <p className="output-description">Coal replaced</p>
                  </div>

                  <div className="output-card highlight">
                    <div className="output-icon">⛽</div>
                    <h3>Diesel Equivalent</h3>
                    <p className="output-value">
                      {prediction.dieselEquivalent} L
                    </p>
                    <p className="output-description">Diesel replaced</p>
                  </div>
                </div>

                <div className="visualization-section">
                  <h3>Yield Distribution</h3>
                  <div className="yield-pie-chart">
                    <h3>Yield Distribution</h3>
                    <div className="pie-chart-container">
                      <div className="pie-chart-wrapper">
                        <div
                          className="pie-chart"
                          style={{
                            "--hydrochar-value": `${
                              (prediction.hydrocharYield /
                                inputs.biomassAmount) *
                              360
                            }deg`,
                            "--liquid-value": `${
                              ((prediction.hydrocharYield +
                                prediction.liquidByProduct) /
                                inputs.biomassAmount) *
                              360
                            }deg`,
                            "--gas-value": `${
                              ((prediction.hydrocharYield +
                                prediction.liquidByProduct +
                                prediction.gasYield) /
                                inputs.biomassAmount) *
                              360
                            }deg`,
                          }}
                        >
                          <div className="pie-center">
                            <span>Yield</span>
                          </div>
                        </div>
                      </div>
                      <div className="pie-legend">
                        <div className="legend-item">
                          <div className="color-box hydrochar"></div>
                          <span>Hydrochar: {prediction.hydrocharYield} kg</span>
                        </div>
                        <div className="legend-item">
                          <div className="color-box liquid"></div>
                          <span>Liquid: {prediction.liquidByProduct} L</span>
                        </div>
                        <div className="legend-item">
                          <div className="color-box gas"></div>
                          <span>Gas: {prediction.gasYield} m³</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="energy-comparison">
                    <h3>Energy Equivalent Comparison</h3>
                    <div className="comparison-chart">
                      <div className="comparison-item">
                        <span className="label">Hydrochar Energy</span>
                        <div className="bar-container">
                          <div
                            className="energy-bar hydrochar"
                            style={{
                              width: `${
                                (prediction.energyContent / 30) * 100
                              }%`,
                            }}
                          >
                            <span className="bar-value">
                              {prediction.energyContent} MJ/kg
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="comparison-item">
                        <span className="label">Coal Equivalent</span>
                        <div className="bar-container">
                          <div
                            className="energy-bar coal"
                            style={{ width: `${(24 / 30) * 100}%` }}
                          >
                            <span className="bar-value">24 MJ/kg</span>
                          </div>
                        </div>
                      </div>
                      <div className="comparison-item">
                        <span className="label">Diesel Equivalent</span>
                        <div className="bar-container">
                          <div
                            className="energy-bar diesel"
                            style={{ width: `${(36 / 40) * 100}%` }}
                          >
                            <span className="bar-value">36 MJ/L</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="recommendations">
                  <h3>Optimization Recommendations</h3>
                  <div className="recommendation-cards">
                    {getRecommendations().map((rec, index) => (
                      <div
                        key={index}
                        className={`recommendation-card ${rec.priority}`}
                      >
                        <div className="rec-icon">{rec.icon}</div>
                        <div className="rec-content">
                          <h4>{rec.title}</h4>
                          <p>{rec.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="placeholder-output">
                <div className="placeholder-icon">🔍</div>
                <h3>Awaiting Input Parameters</h3>
                <p>
                  Adjust the parameters above, then click "Predict Outputs" to
                  see the estimated outputs.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Information Section */}
        <div className="information-section">
          <div className="info-header">
            <h2>About These Estimates</h2>
            <div className="ai-badge">Prototype</div>
          </div>
          <div className="info-content">
            <div className="info-text">
              <p>
                The outputs are calculated with simplified, rule-based formulas
                that illustrate how process conditions affect hydrothermal
                carbonization. A model trained on experimental data is future work.
              </p>

              <div className="model-features">
                <div className="model-feature">
                  <div className="feature-icon">📊</div>
                  <div className="feature-text">
                    <h4>Rule-Based Simulation</h4>
                    <p>Instant estimates from the selected process conditions</p>
                  </div>
                </div>

                <div className="model-feature">
                  <div className="feature-icon">🔍</div>
                  <div className="feature-text">
                    <h4>Parameter Guidance</h4>
                    <p>Suggests changes to temperature, time, moisture and catalyst</p>
                  </div>
                </div>

                <div className="model-feature">
                  <div className="feature-icon">🔄</div>
                  <div className="feature-text">
                    <h4>Planned: Data-Driven Model</h4>
                    <p>Replace the formulas with a model fitted to lab results</p>
                  </div>
                </div>
              </div>

              <div className="model-parameters">
                <h4>Key Parameters Analyzed:</h4>
                <ul>
                  <li>Biomass composition and moisture content</li>
                  <li>Temperature and pressure relationships</li>
                  <li>Reaction kinetics and time optimization</li>
                  <li>Catalyst effects on yield and quality</li>
                  <li>pH influence on hydrochar properties</li>
                </ul>
              </div>

              <p className="model-note">
                These values are illustrative and not experimentally validated. Actual results may vary based on biomass
                quality, equipment efficiency, and process conditions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
