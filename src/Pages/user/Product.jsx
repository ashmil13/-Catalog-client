import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Product = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(import.meta.env.VITE_BACKEND_URL + '/api/products');
        if (response.data.success) {
          setProducts(response.data.data);
        } else {
          setError('Failed to fetch products');
        }
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Error loading products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const UPLOADS_URL = import.meta.env.VITE_BACKEND_URL + '/uploads';

  return (
    <>
      <div className="container py-5">
        <div className="row g-4" id="products">
          {loading ? (
            <div className="col-12 text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : error ? (
            <div className="col-12 text-center py-5">
              <p className="text-danger fs-5">{error}</p>
            </div>
          ) : products.length === 0 ? (
            <div className="col-12 text-center py-5">
              <p className="text-muted fs-5">No products available at the moment.</p>
            </div>
          ) : (
            products.map(product => (
              <div key={product._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <div className="card h-100 border-0 shadow-sm transition-hover">
                  <div className="bg-white d-flex align-items-center justify-content-center border-bottom overflow-hidden" style={{ height: '250px', padding: '10px' }}>
                    <img 
                      src={`${UPLOADS_URL}/${product.image}`} 
                      alt={product.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/200?text=No+Image';
                      }}
                    />
                  </div>
                  <div className="card-body d-flex flex-column">
                    <div className="mb-2">
                       <span className="badge bg-secondary mb-2">{product.category}</span>
                       <h5 className="card-title fw-bold text-truncate">{product.name}</h5>
                    </div>
                    <p className="card-text text-muted small" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {product.description}
                    </p>
                    <div className="mt-auto d-flex align-items-center">
                      <span className="fs-5 fw-bold text-success">${product.price}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default Product;
