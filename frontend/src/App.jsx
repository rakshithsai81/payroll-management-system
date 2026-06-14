import { useState } from 'react'
import './App.css'

function App() {
  const [income, setIncome] = useState('')
  const [tax, setTax] = useState(null)
  const [report, setReport] = useState([])

  const calculateTax = async () => {
    const res = await fetch('http://localhost:5000/api/tax/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ annual_income: Number(income) })
    })
    const data = await res.json()
    setTax(data)
  }

  const loadReport = async () => {
    const res = await fetch('http://localhost:5000/api/reports/payroll')
    const data = await res.json()
    setReport(data)
  }

  const exportCSV = () => {
    window.location.href = 'http://localhost:5000/api/export'
  }

  return (
    <div className="container">
      <h1>Payroll Management System</h1>

      <div className="card">
        <h2>Tax Calculator</h2>
        <input type="number" placeholder="Annual Income" onChange={(e) => setIncome(e.target.value)} />
        <button onClick={calculateTax}>Calculate Tax</button>

        {tax && (
          <p>Tax: {tax.tax_percentage}% | Amount: ₹{tax.tax_amount}</p>
        )}
      </div>

      <div className="card">
        <h2>Payroll Report</h2>
        <button onClick={loadReport}>Load Report</button>

        {report.map((item) => (
          <p key={item.id}>
            {item.first_name} {item.last_name} - ₹{item.net_salary}
          </p>
        ))}
      </div>

      <div className="card">
        <h2>Export Bank File</h2>
        <button onClick={exportCSV}>Export CSV</button>
      </div>
    </div>
  )
}

export default App