import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare, faTrash } from '@fortawesome/free-solid-svg-icons';
import './Adminproduct.css';

const Adminproduct = () => {
 
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editProductId, setEditProductId] = useState(null);

  const [productFormData, setProductFormData] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    image: null
  });

 
  const API_URL = import.meta.env.VITE_BACKEND_URL + '/api/products';
  const UPLOADS_URL = import.meta.env.VITE_BACKEND_URL + '/uploads';

  
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      if (response.data.success) {
        setProducts(response.data.data);
      }
    } catch (err) {
      setError('Failed to fetch products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);


  const handleProductChange = (e) => {
    if (e.target.name === 'image') {
      setProductFormData({
        ...productFormData,
        [e.target.name]: e.target.files[0]
      });
    } else {
      setProductFormData({
        ...productFormData,
        [e.target.name]: e.target.value
      });
    }
  };

  const handleEditClick = (product) => {
    setIsEditing(true);
    setEditProductId(product._id);
    setProductFormData({
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description,
      image: null
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditProductId(null);
    setProductFormData({
      name: '',
      price: '',
      category: '',
      description: '',
      image: null
    });
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('name', productFormData.name);
    formData.append('price', productFormData.price);
    formData.append('category', productFormData.category);
    formData.append('description', productFormData.description);
    if (productFormData.image) {
      formData.append('image', productFormData.image);
    }

    try {
      let response;
      if (isEditing) {
        response = await axios.put(`${API_URL}/${editProductId}`, formData, {
          headers: { 
            'Content-Type': 'multipart/form-data',
            'Authorization': localStorage.getItem('token')
          }
        });
      } else {
        response = await axios.post(API_URL, formData, {
          headers: { 
            'Content-Type': 'multipart/form-data',
            'Authorization': localStorage.getItem('token')
          }
        });
      }

      if (response.data.success) {
        if (isEditing) {
          setProducts(products.map(p => p._id === editProductId ? response.data.data : p));
          handleCancelEdit();
        } else {
          setProducts([response.data.data, ...products]);
          setProductFormData({
            name: '',
            price: '',
            category: '',
            description: '',
            image: null
          });
        }
        e.target.reset();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  const handleProductDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      const response = await axios.delete(`${API_URL}/${id}`, {
        headers: {
          'Authorization': localStorage.getItem('token')
        }
      });
      if (response.data.success) {
        setProducts(products.filter(product => product._id !== id));
      }
    } catch (err) {
      alert('Failed to delete product');
    }
  };

  return (
    <div className="admin-product-container">
      <div className="admin-product-header">
        <h2>Welcome, {JSON.parse(localStorage.getItem('user') || '{}')?.name || 'Admin'}</h2>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="admin-product-content">
       
        <div className="admin-forms-column">
          <div className="product-form-section mb-4">
            <h3>{isEditing ? 'Edit Product' : 'Add New Product'}</h3>
            <form onSubmit={handleProductSubmit} className="product-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Product Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={productFormData.name}
                    onChange={handleProductChange}
                    required
                    placeholder="Enter product name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="price">Price</label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={productFormData.price}
                    onChange={handleProductChange}
                    required
                    placeholder="Enter price"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              <div className='row mb-4'>
                <div className='col-md-6'>
                  <label htmlFor="category" className='form-label'>Category</label>
                  <input
                    type="text"
                    id="category"
                    name="category"
                    value={productFormData.category}
                    onChange={handleProductChange}
                    required
                    placeholder="Enter category"
                    className='form-control'
                  />
                </div>
                <div className='col-md-6'>
                  <label htmlFor='productImage' className='form-label'>Product Image {isEditing && '(Optional)'}</label>
                  <input
                    type='file'
                    name='image'
                    className='form-control'
                    onChange={handleProductChange}
                    accept='image/*'
                    required={!isEditing}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={productFormData.description}
                  onChange={handleProductChange}
                  required
                  placeholder="Enter product description"
                  rows="3"
                />
              </div>

              <div className="form-actions-edit">
                <button type="submit" className="add-product-btn" disabled={loading}>
                  {loading ? (isEditing ? 'Updating...' : 'Adding...') : (isEditing ? 'Update Product' : 'Add Product')}
                </button>
                {isEditing && (
                  <button type="button" onClick={handleCancelEdit} className="cancel-edit-btn">
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        
        <div className="admin-lists-column">
          <div className="product-list-section mb-4">
            {products.length > 0 && <h3>Product List ({products.length})</h3>}
            <div className="product-list">
              {loading && products.length === 0 ? (
                <div className="loading">Loading products...</div>
              ) : products.length === 0 ? (
                <div className="no-products">
                  <p>No products added yet.</p>
                </div>
              ) : (
                <div className="product-table-container">
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Product Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => (
                        <tr key={product._id}>
                          <td>
                            <div className="table-img-container">
                              <img
                                src={`${UPLOADS_URL}/${product.image}`}
                                alt={product.name}
                                className="table-img"
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = 'https://via.placeholder.com/40';
                                }}
                              />
                            </div>
                          </td>
                          <td>
                            <div className="table-product-name">{product.name}</div>
                          </td>
                          <td>
                            <span className="table-category">{product.category}</span>
                          </td>
                          <td>
                            <span className="table-price">${product.price}</span>
                          </td>
                          <td>
                            <span className="table-date">
                              {new Date(product.createdAt).toLocaleDateString()}
                            </span>
                          </td>
                          <td>
                            <div className="table-actions">
                              <button
                                onClick={() => handleEditClick(product)}
                                className="edit-table-btn"
                                title="Edit Product"
                              >
                                <FontAwesomeIcon icon={faPenToSquare} />
                              </button>
                              <button
                                onClick={() => handleProductDelete(product._id)}
                                className="delete-table-btn"
                                title="Delete Product"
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

export default Adminproduct