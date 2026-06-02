// src/components/triage/Dashboard.jsx
import React from 'react';

const Dashboard = ({ 
  records, 
  onNewTriage, 
  onDeleteRecord, 
  onClearAll 
}) => {
  if (records.length === 0) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '80px 20px', 
        color: '#666',
        backgroundColor: 'white',
        borderRadius: '16px',
        border: '1px solid #e5e7eb'
      }}>
        <h3>No triage records yet</h3>
        <p style={{ marginTop: '12px' }}>Complete your first triage assessment to see records here.</p>
        
        <button 
          onClick={onNewTriage}
          style={{
            marginTop: '30px',
            padding: '14px 32px',
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            fontSize: '1.1rem',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Start New Triage
        </button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '24px' 
      }}>
        <h2 style={{ margin: 0 }}>Recent Triage Records ({records.length})</h2>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            onClick={onNewTriage}
            style={{
              padding: '10px 20px',
              backgroundColor: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            + New Triage
          </button>
          
          <button 
            onClick={onClearAll}
            style={{
              padding: '10px 20px',
              backgroundColor: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            🗑️ Clear All
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {records.map(record => {
          const vitals = record.vitals || {};
          const result = record.result || {};

          return (
            <div key={record.id} style={{
              padding: '20px',
              backgroundColor: 'white',
              borderRadius: '16px',
              border: '1px solid #e5e7eb',
              boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
              position: 'relative'
            }}>
              {/* Delete Button */}
              <button
                onClick={() => onDeleteRecord(record.id)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'none',
                  border: 'none',
                  color: '#ef4444',
                  fontSize: '1.5rem',
                  cursor: 'pointer'
                }}
              >
                ×
              </button>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong style={{ fontSize: '1.25rem' }}>
                  {vitals.patientName || "Unknown Patient"}
                </strong>
                <small style={{ color: '#888' }}>
                  {new Date(record.timestamp).toLocaleString()}
                </small>
              </div>

              <div style={{ marginTop: '12px', fontSize: '2rem', fontWeight: 'bold',
                color: result.priority === 'Red' ? '#ef4444' : 
                       result.priority === 'Orange' ? '#f59e0b' : 
                       result.priority === 'Yellow' ? '#eab308' : '#10b981' }}>
                {result.priority}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;