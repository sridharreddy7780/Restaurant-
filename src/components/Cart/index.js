import './Cart.css'

const Cart = ({cartItems}) => (
  <div className="cart-items">
    <h2>Cart</h2>
    {cartItems.length === 0 ? (
      <p>Your cart is empty</p>
    ) : (
      <ul>
        {cartItems.map((item, index) => (
          <li key={index}>
            {item.name} - ₹{item.price} x {item.quantity}
          </li>
        ))}
      </ul>
    )}
  </div>
)

export default Cart
