import { useEffect, useMemo, useState } from 'react';
import './App.css';

const API_BASE_URL = 'http://localhost:8000/api';

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ id: '', name: '', description: '', price: '', quantity: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/products`);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data = await response.json();
      setProducts(Array.isArray(data) ? data : []);
      setError('');
    } catch (err) {
      setError('Failed to fetch products: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;
    return products.filter((product) =>
      product.id.toString().toLowerCase().includes(query) ||
      product.name.toLowerCase().includes(query) ||
      (product.discription && product.discription.toLowerCase().includes(query))
    );
  }, [products, search]);

  const handleInputChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleAddProduct = async (event) => {
    event.preventDefault();
    const { id, name, description, price, quantity } = form;

    if (!id || !name || !price || !quantity) {
      setError('Please fill in all required fields.');
      setStatus('');
      return;
    }

    try {
      setLoading(true);
      const isEditing = editingId !== null;
      const url = isEditing 
        ? `${API_BASE_URL}/products/${editingId}`
        : `${API_BASE_URL}/products`;
      
      const method = isEditing ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: parseInt(id),
          name,
          discription: description,
          price: parseFloat(price),
          quantity: parseInt(quantity),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to save product');
      }

      await fetchProducts();
      setForm({ id: '', name: '', description: '', price: '', quantity: '' });
      setEditingId(null);
      setError('');
      setStatus(isEditing ? 'Product updated successfully' : 'Product added successfully');
      setTimeout(() => setStatus(''), 3000);
    } catch (err) {
      setError('Error saving product: ' + err.message);
      setStatus('');
    } finally {
      setLoading(false);
    }
  };

  const handleEditProduct = (product) => {
    setForm({
      id: product.id.toString(),
      name: product.name,
      description: product.discription || '',
      price: product.price.toString(),
      quantity: product.quantity.toString(),
    });
    setEditingId(product.id);
  };

  const handleCancelEdit = () => {
    setForm({ id: '', name: '', description: '', price: '', quantity: '' });
    setEditingId(null);
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete product');
      }

      await fetchProducts();
      setError('');
      setStatus('Product deleted successfully');
      setTimeout(() => setStatus(''), 3000);
    } catch (err) {
      setError('Error deleting product: ' + err.message);
      setStatus('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand-panel">
          <span className="brand-icon">📦</span>
          <div>
            <div className="brand-title">Akash Trac</div>
            <div className="brand-subtitle">Inventory tracking simplified</div>
          </div>
        </div>
        <div className="search-panel">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by id, name or description..."
            aria-label="Search products"
            disabled={loading}
          />
        </div>
      </header>

      <main className="content-grid">
        <section className="main-column">
          <div className="summary-card">
            <span>Total:</span>
            <strong>{filteredProducts.length}</strong>
          </div>

          <section className="card add-card">
            <div className="card-header">
              {editingId ? `Edit Product #${editingId}` : 'Add Product'}
            </div>
            <form className="product-form" onSubmit={handleAddProduct}>
              <div className="field-row">
                <input
                  type="number"
                  value={form.id}
                  onChange={handleInputChange('id')}
                  placeholder="ID"
                  disabled={editingId !== null || loading}
                />
                <input
                  type="text"
                  value={form.name}
                  onChange={handleInputChange('name')}
                  placeholder="Name"
                  disabled={loading}
                />
                <input
                  type="text"
                  value={form.description}
                  onChange={handleInputChange('description')}
                  placeholder="Description"
                  disabled={loading}
                />
                <input
                  type="number"
                  step="0.01"
                  value={form.price}
                  onChange={handleInputChange('price')}
                  placeholder="Price"
                  disabled={loading}
                />
              </div>
              <div className="field-row small-row">
                <input
                  type="number"
                  value={form.quantity}
                  onChange={handleInputChange('quantity')}
                  placeholder="Quantity"
                  disabled={loading}
                />
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : editingId ? 'Update' : 'Add'}
                  </button>
                  {editingId && (
                    <button 
                      type="button" 
                      className="btn btn-secondary" 
                      onClick={handleCancelEdit}
                      disabled={loading}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </form>
            {error && <div className="alert alert-error">{error}</div>}
            {!error && status && <div className="alert alert-success">{status}</div>}
          </section>

          <section className="card table-card">
            <div className="card-header">Products</div>
            {loading && <div style={{ padding: '20px', textAlign: 'center', color: '#aaa' }}>Loading...</div>}
            {!loading && (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>NAME</th>
                      <th>DESCRIPTION</th>
                      <th>PRICE</th>
                      <th>QUANTITY</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.length > 0 ? (
                      filteredProducts.map((product) => (
                        <tr key={product.id}>
                          <td>{product.id}</td>
                          <td>{product.name}</td>
                          <td>{product.discription || '—'}</td>
                          <td>${product.price.toFixed(2)}</td>
                          <td>{product.quantity}</td>
                          <td>
                            <button
                              className="action-button"
                              type="button"
                              onClick={() => handleEditProduct(product)}
                              disabled={loading}
                            >
                              Edit
                            </button>
                            <button
                              className="action-button"
                              type="button"
                              onClick={() => handleDeleteProduct(product.id)}
                              disabled={loading}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="empty-row">
                          No products found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </section>

        <aside className="side-column">
          <section className="promo-card">
            <div className="promo-badge">Track. Manage. Grow.</div>
            <p>
              Streamline your inventory with smart product management that scales with your business.
            </p>
            <div className="promo-footer">
              POWERED BY <span>AKASH</span>
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
}

export default App;