# EMI Calculator

A responsive EMI calculator built with React and Vite.

## Features
- Loan amount, annual interest rate and tenure inputs
- Tenure can be entered in years or months
- Monthly EMI, total interest and total repayment
- Principal-versus-interest visual breakdown
- Input validation and responsive layout
- Indian Rupee formatting

## Run locally
1. Install Node.js (LTS).
2. Extract this folder and open it in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Build
Run `npm run build`. The production files will be generated in `dist/`.

## EMI formula
For a positive monthly interest rate:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where P is principal, r is monthly interest rate (annual rate / 12 / 100), and n is the number of monthly instalments. For a 0% interest rate, EMI is principal divided by the number of months.

## Note
This calculator provides an estimate. Actual lender calculations may vary based on fees, rate type and repayment terms.
