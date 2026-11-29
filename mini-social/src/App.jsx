import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useGetProductsQuery, useGetCategoriesQuery } from './apiSlice';
import { addToCart, removeFromCart, clearCart, selectCartItems, selectCartTotal } from './cartSlice';

function App() {
  const [showCart, setShowCart] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  
  const dispatch = useDispatch();
  
  const { data: products, isLoading } = useGetProductsQuery();
  const { data: categories } = useGetCategoriesQuery();
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);

  const filteredProducts = products?.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || p.category === category;
    return matchesSearch && matchesCategory;
  });

  if (isLoading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '16px', fontFamily: 'sans-serif' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>🛍️ Shop</h2>
        <button onClick={() => setShowCart(!showCart)} style={{ padding: '8px 16px', cursor: 'pointer', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px' }}>
          {showCart ? 'Back to Shop' : `Cart (${cartItems.length})`}
        </button>
      </div>

      {showCart ? (
        <div>
          {cartItems.length === 0 && <p>Cart is empty.</p>}
          {cartItems.map(item => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
              <img src={item.image} alt={item.title} style={{ width: '50px', height: '50px', objectFit: 'contain' }} />
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: '12px' }}>{item.title.substring(0, 20)}...</p>
                <p style={{ margin: 0, fontWeight: 'bold' }}>${item.price} (x{item.quantity})</p>
              </div>
              <button onClick={() => dispatch(removeFromCart(item.id))} style={{ background: 'red', color: 'white', border: 'none', padding: '5px', borderRadius: '4px', cursor: 'pointer' }}>X</button>
            </div>
          ))}
          {cartItems.length > 0 && (
            <>
              <h3>Total: ${cartTotal.toFixed(2)}</h3>
              <button onClick={() => dispatch(clearCart())} style={{ width: '100%', padding: '10px', background: '#333', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Clear Cart</button>
            </>
          )}
        </div>
      ) : (
        <div>
          <input 
            type="text" 
            placeholder="🔍 Search products..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', padding: '10px', fontSize: '14px', borderRadius: '8px', border: '1px solid #ccc', marginBottom: '10px', boxSizing: 'border-box' }}
          />

          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '10px', marginBottom: '10px' }}>
            <button 
              onClick={() => setCategory('all')}
              style={{ padding: '6px 12px', borderRadius: '20px', border: '1px solid #ccc', background: category === 'all' ? '#4f46e5' : 'white', color: category === 'all' ? 'white' : 'black', cursor: 'pointer', whiteSpace: 'nowrap' }}
            >
              All
            </button>
            {categories?.map(c => (
              <button 
                key={c}
                onClick={() => setCategory(c)}
                style={{ padding: '6px 12px', borderRadius: '20px', border: '1px solid #ccc', background: category === c ? '#4f46e5' : 'white', color: category === c ? 'white' : 'black', cursor: 'pointer', whiteSpace: 'nowrap', textTransform: 'capitalize' }}
              >
                {c}
              </button>
            ))}
          </div>

          {filteredProducts?.length === 0 && <p>No products found.</p>}

          {filteredProducts?.map((p) => (
            <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', border: '1px solid #eee', padding: '10px', borderRadius: '8px' }}>
              <img src={p.image} alt={p.title} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
              <div style={{ flex: 1 }}>
                <p style={{ margin: '0 0 5px 0', fontSize: '13px', fontWeight: 'bold' }}>{p.title.substring(0, 30)}...</p>
                <p style={{ margin: '0 0 5px 0', color: '#4f46e5', fontWeight: 'bold' }}>${p.price}</p>
                <button onClick={() => dispatch(addToCart(p))} style={{ padding: '5px 10px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Add</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App; 