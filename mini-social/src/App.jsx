
import { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import {
  useGetProductsQuery,
  useGetCategoriesQuery,
} from './apiSlice';

import {
  addToCart,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  selectCartItems,
  selectCartTotal,
} from './cartSlice';

function App() {
  const [showCart, setShowCart] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const dispatch = useDispatch();

  // API data
  const {
    data: products,
    isLoading,
    isError,
  } = useGetProductsQuery();

  const {
    data: categories,
  } = useGetCategoriesQuery();

  // Redux data
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);

  // Search and category filter
  const filteredProducts = products?.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'all' || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (isLoading) {
    return <h2 style={{ textAlign: 'center' }}>Loading...</h2>;
  }

  if (isError) {
    return <h2 style={{ textAlign: 'center' }}>Something went wrong!</h2>;
  }

  return (
    <div style={{
      maxWidth: '600px',
      margin: 'auto',
      padding: '20px',
      fontFamily: 'Arial',
    }}>

      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <h2>🛍️ My Shopping Store</h2>

        <button
          onClick={() => setShowCart(!showCart)}
          style={buttonStyle}
        >
          {showCart
            ? 'Back to Shop'
            : `Cart (${cartItems.reduce((sum, item) => sum + item.quantity, 0)})`}
        </button>
      </div>

      {showCart ? (

        /* CART PAGE */
        <div>
          <h2>My Cart</h2>

          {cartItems.length === 0 && (
            <p>Your cart is empty.</p>
          )}

          {cartItems.map((item) => (
            <div
              key={item.id}
              style={cardStyle}
            >
              <img
                src={item.image}
                alt={item.title}
                style={imageStyle}
              />

              <div style={{ flex: 1 }}>
                <p>{item.title.substring(0, 35)}...</p>

                <strong>${item.price}</strong>

                <p>Quantity: {item.quantity}</p>
              </div>

              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                style={{
                  ...buttonStyle,
                  background: 'red',
                }}
              >
                Remove
              </button>
            </div>
          ))}

          {cartItems.length > 0 && (
            <>
              <h2>Total: ${cartTotal.toFixed(2)}</h2>

              <button
                onClick={() => dispatch(clearCart())}
                style={{
                  ...buttonStyle,
                  width: '100%',
                  background: '#222',
                }}
              >
                Clear Cart
              </button>
            </>
          )}
        </div>

      ) : (

        /* SHOP PAGE */
        <div>

          {/* Search */}
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '15px',
              boxSizing: 'border-box',
            }}
          />

          {/* Categories */}
          <div style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            marginBottom: '20px',
          }}>

            <button
              onClick={() => setCategory('all')}
              style={{
                ...buttonStyle,
                background: category === 'all' ? '#4f46e5' : '#888',
              }}
            >
              All
            </button>

            {categories?.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                style={{
                  ...buttonStyle,
                  background: category === c ? '#4f46e5' : '#888',
                  whiteSpace: 'nowrap',
                }}
              >
                {c}
              </button>
            ))}

          </div>

          {/* Products */}
          {filteredProducts?.length === 0 && (
            <p>No products found.</p>
          )}

          {filteredProducts?.map((product) => {

            // Find current product in cart
            const cartItem = cartItems.find(
              (item) => item.id === product.id
            );

            return (
              <div
                key={product.id}
                style={cardStyle}
              >

                <img
                  src={product.image}
                  alt={product.title}
                  style={imageStyle}
                />

                <div style={{ flex: 1 }}>

                  <p style={{ fontWeight: 'bold' }}>
                    {product.title.substring(0, 35)}...
                  </p>

                  <h3 style={{ color: '#4f46e5' }}>
                    ${product.price}
                  </h3>

                  {/* Quantity Controls */}
                  {cartItem ? (

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '15px',
                    }}>

                      <button
                        onClick={() =>
                          dispatch(decreaseQuantity(product.id))
                        }
                        style={quantityButton}
                      >
                        -
                      </button>

                      <strong>{cartItem.quantity}</strong>

                      <button
                        onClick={() =>
                          dispatch(addToCart(product))
                        }
                        style={quantityButton}
                      >
                        +
                      </button>

                    </div>

                  ) : (

                    <button
                      onClick={() => dispatch(addToCart(product))}
                      style={buttonStyle}
                    >
                      Add to Cart
                    </button>

                  )}

                </div>
              </div>
            );
          })}

        </div>
      )}

    </div>
  );
}

// Styles
const buttonStyle = {
  padding: '9px 15px',
  background: '#4f46e5',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
};

const quantityButton = {
  padding: '6px 14px',
  background: '#4f46e5',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  fontSize: '18px',
  cursor: 'pointer',
};

const cardStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '15px',
  padding: '12px',
  marginBottom: '15px',
  border: '1px solid #ddd',
  borderRadius: '8px',
};

const imageStyle = {
  width: '75px',
  height: '75px',
  objectFit: 'contain',
};

export default App;
