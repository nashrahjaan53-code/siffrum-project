import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminSettings() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/admin/all', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAdmins(response.data.admins);
    } catch (error) {
      console.error('Error fetching admins:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', color: 'white' }}>
      <h1>Admin Settings</h1>
      <p style={{ color: '#ffaa00' }}>⚠️ Super Admin Only</p>
      
      <div style={{ marginTop: '30px' }}>
        <h2>Manage Admins</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#1a1f2e' }}>
                <th style={{ padding: '10px', textAlign: 'left' }}>Name</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Email</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Role</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Status</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {admins.map(admin => (
                <tr key={admin.id} style={{ borderBottom: '1px solid #444' }}>
                  <td style={{ padding: '10px' }}>{admin.name}</td>
                  <td style={{ padding: '10px' }}>{admin.email}</td>
                  <td style={{ padding: '10px' }}>
                    <span style={{
                      background: admin.role === 'super_admin' ? '#ffaa00' : 
                                 admin.role === 'admin' ? '#00aaff' : '#555',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      color: 'white'
                    }}>
                      {admin.role}
                    </span>
                  </td>
                  <td style={{ padding: '10px' }}>
                    <span style={{
                      background: admin.isActive ? '#00cc66' : '#ff4444',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      color: 'white'
                    }}>
                      {admin.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td style={{ padding: '10px' }}>
                    <button style={{ marginRight: '10px', padding: '5px 10px' }}>
                      Edit Role
                    </button>
                    <button style={{ background: '#ff4444', padding: '5px 10px' }}>
                      {admin.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminSettings;