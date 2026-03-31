import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import './Adminproduct.css';

const Profile = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(import.meta.env.VITE_BACKEND_URL + '/api/user/all');
        if (response.data.success) {
          setUsers(response.data.data);
        } else {
          setError(response.data.message || 'Failed to fetch users');
        }
      } catch (err) {
        console.error('Error fetching users:', err);
        setError('Error fetching users. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleUserDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      const response = await axios.delete(import.meta.env.VITE_BACKEND_URL + `/api/user/${id}`);
      if (response.data.success) {
        setUsers(users.filter(user => user._id !== id));
      } else {
        alert(response.data.message || 'Failed to delete user');
      }
    } catch (err) {
      console.error('Error deleting user:', err);
      alert('Error deleting user. Please try again later.');
    }
  };

  return (
    <div className="admin-product-container">
      <div className="admin-product-header">
        <h2>User Management</h2>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="admin-product-content" style={{ display: 'block' }}>
        <div className="admin-lists-column">
          <div className="product-list-section mb-4">
            <h3>Registered Users ({users.length})</h3>
            
            <div className="product-list">
              {loading ? (
                <div className="loading">Loading users...</div>
              ) : users.length === 0 ? (
                <div className="no-products">
                  <div className="text-muted mb-3" style={{ fontSize: '3rem' }}>👥</div>
                  <p>No users found. Once users register, they will appear here.</p>
                </div>
              ) : (
                <div className="product-table-container">
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user._id}>
                          <td>
                            <div className="table-product-name">{user.name}</div>
                          </td>
                          <td>
                            <span className="table-category">{user.email}</span>
                          </td>
                          <td>
                            <div className="table-actions">
                              <button
                                onClick={() => handleUserDelete(user._id)}
                                className="delete-table-btn"
                                title="Delete User"
                              >
                                <FontAwesomeIcon icon={faTrash} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;