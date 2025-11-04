import React, { useState } from 'react';
import './styles.css';

function App() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Laptop',
      category: 'Electronics',
      image: '/images/laptop.jpg',
      price: 100,
      quantity: 10,
      description: 'A high-performance laptop.',
      specs: '16GB RAM, 512GB SSD',
    },
    {
      id: 2,
      name: 'Book',
      category: 'Books',
      image: '/images/books.jpg',
      price: 20,
      quantity: 3,
      description: 'An interesting novel.',
      specs: 'Paperback, 300 pages',
    },
    {
      id: 3,
      name: 'Shoes',
      category: 'Fashion',
      image: '/images/shoes.jpg',
      price: 50,
      quantity: 8,
      description: 'Comfortable running shoes.',
      specs: 'Size 10, Leather',
    },
  ]);

  const [cart, setCart] = useState([]);
  const [view, setView] = useState('list');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filter, setFilter] = useState('All');

  const [form, setForm] = useState({
    name: '',
    category: '',
    image: '',
    description: '',
    specs: '',
    price: '',
    quantity: '',
  });

  const addProduct = () => {
    if (!form.name || !form.category || !form.image || !form.description || !form.specs || !form.price || !form.quantity) {
      alert('Please fill all fields!');
      return;
    }
    const newProduct = {
      ...form,
      id: products.length + 1,
      price: parseFloat(form.price),
      quantity: parseInt(form.quantity),
    };
    setProducts([...products, newProduct]);
    setForm({
      name: '',
      category: '',
      image: '',
      description: '',
      specs: '',
      price: '',
      quantity: '',
    });
    setView('list');
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCart([]); // Clears the cart
  };

  const updateQuantity = (id, delta) => {
    setProducts(products.map(p =>
      p.id === id ? { ...p, quantity: Math.max(0, p.quantity + delta) } : p
    ));
  };

  const categories = ['All', ...new Set(products.map(p => p.category))];
  const filteredProducts = filter === 'All' ? products : products.filter(p => p.category === filter);
  const overallTotal = filteredProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0);

  if (view === 'detail' && selectedProduct) {
    const product = selectedProduct;
    const subtotal = product.price * product.quantity;
    const isLowStock = product.quantity < 5;
    return (
      <div className="app">
        <h1>Product Details</h1>
        <div className={`product-detail ${isLowStock ? 'low-stock' : ''}`}>
          <img src={product.image} alt={product.name} />
          <h2>{product.name}</h2>
          <p>Category: {product.category}</p>
          <p>Description: {product.description}</p>
          <p>Specs: {product.specs}</p>
          <p>Price: ${product.price}</p>
          <p>Quantity: {product.quantity}</p>
          <p>Subtotal: ${subtotal.toFixed(2)}</p>
          {isLowStock && <span className="low-stock-label">Low Stock</span>}
          <div className="buttons">
            <button onClick={() => updateQuantity(product.id, -1)} disabled={product.quantity <= 0}>-</button>
            <button onClick={() => updateQuantity(product.id, 1)}>+</button>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        </div>
        <button onClick={() => setView('list')}>Back to List</button>
      </div>
    );
  }

  if (view === 'add') {
    return (
      <div className="app">
        <h1>Add New Product</h1>
        <form className="form" onSubmit={(e) => { e.preventDefault(); addProduct(); }}>
          <div>
            <label>Name:</label>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label>Category:</label>
            <input type="text" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          </div>
          <div>
            <label>Image URL:</label>
            <input type="text" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          </div>
          <div>
            <label>Description:</label>
            <input type="text" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div>
            <label>Specs:</label>
            <input type="text" value={form.specs} onChange={(e) => setForm({ ...form, specs: e.target.value })} />
          </div>
          <div>
            <label>Price:</label>
            <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          </div>
          <div>
            <label>Quantity:</label>
            <input type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
          </div>
          <button type="submit">Add Product</button>
        </form>
        <button onClick={() => setView('list')}>Back to List</button>
      </div>
    );
  }

  if (view === 'cart') {
    const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);
    return (
      <div className="app">
        <h1>Your Cart</h1>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="cart-items">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px' }} />
                <h3>{item.name}</h3>
                <p>Price: ${item.price}</p>
                <p>Description: {item.description}</p>
                <p>Specs: {item.specs}</p>
                <button onClick={() => removeFromCart(index)}>Remove</button>
              </div>
            ))}
            <div className="cart-summary">
              <h3>Total: ${cartTotal.toFixed(2)}</h3>
              <button onClick={clearCart}>Clear Cart</button>
            </div>
          </div>
        )}
        <button onClick={() => setView('list')}>Back to List</button>
      </div>
    );
  }

  return (
    <div className="app">
      <u><h1>Product Management App</h1></u>
      <nav>
        <button onClick={() => setView('add')}>Add Product</button>
        <button onClick={() => setView('cart')}>Cart ({cart.length})</button>
      </nav>
      <h2>Product List</h2>
      <select onChange={(e) => setFilter(e.target.value)}>
        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
      </select>
      <div className="product-grid">
        {filteredProducts.map(product => {
          const subtotal = product.price * product.quantity;
          const isLowStock = product.quantity < 5;
          return (
            <div key={product.id} className={`product-card ${isLowStock ? 'low-stock' : ''}`}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>Price: ${product.price}</p>
              <p>Quantity: {product.quantity}</p>
              <p>Subtotal: ${subtotal.toFixed(2)}</p>
              {isLowStock && <span className="low-stock-label">Low Stock</span>}
              <div className="buttons">
                <button onClick={() => updateQuantity(product.id, -1)} disabled={product.quantity <= 0}>-</button>
                <button onClick={() => updateQuantity(product.id, 1)}>+</button>
                <button onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
              <button onClick={() => { setSelectedProduct(product); setView('detail'); }}>View Details</button>
            </div>
          );
        })}
      </div>
      <h3>Overall Total: ${overallTotal.toFixed(2)}</h3>
    </div>
  );
}

export default App;
