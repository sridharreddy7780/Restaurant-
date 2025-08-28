import {AiOutlineShoppingCart} from 'react-icons/ai'
import './Header.css'

const Header = ({restarentDetails, cartCount}) => {
  const {restaurantName} = restarentDetails
  return (
    <header className="header">
      <h1>{restaurantName}</h1>
      <div className="cart">
        <p className="my-orders">My orders</p>
        <span className="cart-count">
          <AiOutlineShoppingCart />
          {cartCount > 0 && (
            <span className="cart-items-count">{cartCount}</span>
          )}
        </span>
      </div>
    </header>
  )
}

export default Header
