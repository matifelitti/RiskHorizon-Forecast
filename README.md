# RiskHorizon Forecast | Monte Carlo Simulator

**RiskHorizon Forecast** is a sophisticated financial tool designed to provide probabilistic wealth projections using Monte Carlo simulations. It helps investors understand the impact of volatility and risk on their initial investment over a long-term time horizon.


## 🚀 Key Features

*   **Monte Carlo Engine:** Runs thousands of simulations to calculate potential outcomes based on expected returns and market volatility.
*   **Probabilistic Stats:** Provides clear insights through **P10 (Worst Case)**, **P50 (Median)**, and **P90 (Best Case)** metrics.
*   **Dynamic UI:** Interactive sidebar with custom-styled inputs for investment amount, time horizon, return, and risk.
*   **Responsive Dashboard:** Optimized for both desktop and mobile viewing with a modern "Dark Mode" aesthetic.
*   **Real-time Visualization:** Integrated with Chart.js to display wealth trajectories over time.

## 🛠️ Tech Stack

- **HTML5:** Semantic structure for financial data display.
- **CSS3:** Custom properties (CSS variables), Grid/Flexbox layout, and advanced input styling.
- **JavaScript (ES6):** Core simulation logic and DOM manipulation.
- **Chart.js:** For high-performance rendering of financial projections.

## ⚙️ How It Works

1.  **Input Parameters:** Set your initial capital, expected annual return, and the asset's volatility.
2.  **Run Simulation:** The engine generates random paths following a geometric Brownian motion (log-normal distribution).
3.  **Analyze Results:** The chart displays the median path shaded with the confidence intervals (P10 and P90) to visualize risk.

## 🔧 Installation & Usage

1. Clone the repository:
   ```bash
   git clone https://github.com/matifelitti/RiskHorizon-Forecast
   ```
2. Navigate to the project folder:
   ```bash
   cd Riskhorizon-Forecast
   ```
3. Open `index.html` in your favorite web browser.

