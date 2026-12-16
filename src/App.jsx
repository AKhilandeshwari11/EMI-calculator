import { useMemo, useState } from 'react';
import React from 'react';

const money = (value) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
}).format(value);

export default function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('10.5');
  const [tenure, setTenure] = useState('5');
  const [unit, setUnit] = useState('years');
  const [calculated, setCalculated] = useState(true);

  const result = useMemo(() => {
    const principal = Number(amount);
    const annualRate = Number(rate);
    const yearsOrMonths = Number(tenure);
    const months = unit === 'years' ? yearsOrMonths * 12 : yearsOrMonths;

    if (!Number.isFinite(principal) || !Number.isFinite(annualRate) ||
        !Number.isFinite(months) || principal <= 0 || annualRate < 0 ||
        months <= 0 || principal > 1000000000 || months > 600) return null;

    const monthlyRate = annualRate / 12 / 100;
    const emi = monthlyRate === 0
      ? principal / months
      : principal * monthlyRate * Math.pow(1 + monthlyRate, months) /
        (Math.pow(1 + monthlyRate, months) - 1);

    const total = emi * months;
    return { emi, totalInterest: total - principal, total, months };
  }, [amount, rate, tenure, unit]);

  const handleCalculate = (event) => {
    event.preventDefault();
    setCalculated(true);
  };

  const valid = result && Number(amount) > 0 && Number(rate) >= 0 &&
    Number(tenure) > 0 && Number.isFinite(result.emi);

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Credit Samadhaan task home">
          <span className="brand-mark">₹</span>
          <span>EMI<span className="brand-light"> Planner</span></span>
        </a>
        <span className="top-note">Simple loan planning</span>
      </header>

      <section className="intro">
        <p className="eyebrow">PLAN YOUR LOAN</p>
        <h1>Know your EMI <span>before you borrow.</span></h1>
        <p className="intro-copy">Estimate your monthly payment, total interest and overall repayment in a few seconds.</p>
      </section>

      <section className="calculator" aria-label="EMI calculator">
        <form className="form-panel" onSubmit={handleCalculate}>
          <div className="panel-heading">
            <div>
              <p className="eyebrow">YOUR LOAN DETAILS</p>
              <h2>Calculate your EMI</h2>
            </div>
            <span className="step">01 / 02</span>
          </div>

          <label className="field">
            <span className="field-label">Loan amount</span>
            <div className="input-wrap">
              <span className="prefix">₹</span>
              <input
                type="number" min="1" max="1000000000" step="1000"
                value={amount} onChange={(e) => { setAmount(e.target.value); setCalculated(false); }}
                required aria-label="Loan amount in rupees"
              />
            </div>
            <span className="hint">Enter the amount you want to borrow</span>
          </label>

          <label className="field">
            <span className="field-label">Interest rate (per year)</span>
            <div className="input-wrap">
              <input
                type="number" min="0" max="100" step="0.01"
                value={rate} onChange={(e) => { setRate(e.target.value); setCalculated(false); }}
                required aria-label="Annual interest rate"
              />
              <span className="suffix">%</span>
            </div>
            <span className="hint">Annual interest rate offered by the lender</span>
          </label>

          <div className="field">
            <span className="field-label">Loan tenure</span>
            <div className="tenure-row">
              <div className="input-wrap tenure-input">
                <input
                  type="number" min="1" max={unit === 'years' ? '50' : '600'} step="1"
                  value={tenure} onChange={(e) => { setTenure(e.target.value); setCalculated(false); }}
                  required aria-label="Loan tenure"
                />
              </div>
              <div className="unit-toggle" role="group" aria-label="Tenure unit">
                <button type="button" className={unit === 'years' ? 'selected' : ''} onClick={() => { setUnit('years'); setCalculated(false); }}>Years</button>
                <button type="button" className={unit === 'months' ? 'selected' : ''} onClick={() => { setUnit('months'); setCalculated(false); }}>Months</button>
              </div>
            </div>
            <span className="hint">Choose how long you plan to repay</span>
          </div>

          <button className="calculate-button" type="submit">Calculate EMI <span aria-hidden="true">→</span></button>
          <p className="form-footnote"><span className="lock">●</span> Your inputs stay in this browser session.</p>
        </form>

        <section className="result-panel" aria-live="polite">
          <div className="result-top">
            <p className="eyebrow">YOUR ESTIMATED EMI</p>
            <span className="result-icon">↗</span>
          </div>
          {valid ? (
            <>
              <p className="emi-value">{money(result.emi)}<span> / month</span></p>
              <p className="result-description">Based on the loan details you entered.</p>
              <div className="result-divider" />
              <div className="breakdown">
                <div className="breakdown-row">
                  <span>Principal amount</span><strong>{money(Number(amount))}</strong>
                </div>
                <div className="breakdown-row">
                  <span>Total interest</span><strong>{money(result.totalInterest)}</strong>
                </div>
                <div className="breakdown-row total-row">
                  <span>Total repayment</span><strong>{money(result.total)}</strong>
                </div>
              </div>
              <div className="share-bar">
                <div className="share-label"><span>Principal</span><span>Interest</span></div>
                <div className="share-track">
                  <span className="principal-bar" style={{ width: `${(Number(amount) / result.total) * 100}%` }} />
                  <span className="interest-bar" />
                </div>
              </div>
              <p className="tenure-summary">Repayment period: <strong>{result.months} months</strong></p>
            </>
          ) : (
            <div className="empty-state">
              <span className="empty-icon">₹</span>
              <h3>Enter valid loan details</h3>
              <p>Use a positive loan amount and tenure, and an annual interest rate of 0% or more.</p>
            </div>
          )}
          <p className="disclaimer">This is an estimate for planning purposes. Your lender's actual EMI may vary based on fees, rate type and repayment terms.</p>
        </section>
      </section>

      <section className="credit-note">
        <span className="note-icon">✓</span>
        <div>
          <h3>Keep your repayments on track</h3>
          <p>Paying EMIs on time is an important part of maintaining a healthy credit history. Choose a repayment amount that fits your budget.</p>
        </div>
      </section>

      <footer>
        <span>EMI Planner · Sample frontend task</span>
        <span>Built with React</span>
      </footer>
    </main>
  );
}
