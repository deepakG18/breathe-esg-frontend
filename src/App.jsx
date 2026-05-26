import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('https://breathe-esg-backend-gct8.onrender.com/api/dashboard/')
      .then(response => {
        setRecords(response.data)
        setLoading(false)
      })
      .catch(error => {
        console.error("Error fetching data:", error)
        setLoading(false)
      })
  }, [])

  // Naya function status update karne ke liye
  const handleApprove = (id) => {
    axios.patch(`https://breathe-esg-backend-gct8.onrender.com/api/approve/${id}/`)
      .then(response => {
        // UI me turant update dikhane ke liye state change karna
        setRecords(records.map(record => 
          record.id === id ? { ...record, review_status: 'APPROVED' } : record
        ));
      })
      .catch(error => console.error("Error approving record:", error));
  };

  const handleFix = (id) => {
    // Browser ka native prompt khulega nayi value lene ke liye
    const newVal = window.prompt("Enter the correct quantity or distance:");
    
    if (newVal !== null && newVal.trim() !== "") {
      axios.patch(`https://breathe-esg-backend-gct8.onrender.com/api/fix/${id}/`, { quantity: newVal })
        .then(response => {
          // UI update: value change karke wapas PENDING kardo
          setRecords(records.map(record => 
            record.id === id ? { ...record, quantity: newVal, review_status: 'PENDING' } : record
          ));
        })
        .catch(error => {
          console.error("Error fixing record:", error);
          alert("Could not update the record. Check format.");
        });
    }
  };

  return (
    <div className="dashboard-container">
      <h1>Breathe ESG - Analyst Dashboard</h1>
      <p>Review normalized emissions data from SAP, Utilities, and Corporate Travel.</p>
      
      {loading ? (
        <p>Loading data from backend...</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Activity Type</th>
              <th>Facility ID</th>
              <th>Quantity</th>
              <th>Scope</th>
              <th>Date</th>
              <th>Review Status</th>
              <th>Action</th> {/* Naya Column */}
            </tr>
          </thead>
          <tbody>
            {records.map(record => (
              <tr 
                key={record.id} 
                className={record.review_status === 'FLAGGED' ? 'flagged-row' : ''}
              >
                <td>{record.id}</td>
                <td>{record.activity_type}</td>
                <td>{record.facility || 'Unknown'}</td>
                <td>{record.quantity} {record.unit}</td>
                <td>Scope {record.scope}</td>
                <td>{record.period_start}</td>
                <td className={`status ${record.review_status.toLowerCase()}`}>
                  {record.review_status}
                </td>
                <td>
                  {record.review_status === 'APPROVED' && (
                    <span className="approved-text">✔ Approved</span>
                  )}
                  {record.review_status === 'PENDING' && (
                    <button 
                      className="approve-btn" 
                      onClick={() => handleApprove(record.id)}
                    >
                      Approve
                    </button>
                  )}
                  {record.review_status === 'FLAGGED' && (
                    <button 
                      className="fix-btn" 
                      onClick={() => handleFix(record.id)}
                      style={{ backgroundColor: '#dc2626', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: '500' }}
                    >
                      Fix Now
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App