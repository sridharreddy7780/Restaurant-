'use client'

import {useState} from 'react'

const Items = props => {
  const {each, updateCart, cartCount} = props
  const {
    dishName,
    dishAvailability,
    dishCalories,
    dishCurrency,
    dishDescription,
    dishId,
    dishImage,
    dishPrice,
    addonCat,
  } = each

  const [count, setCount] = useState(cartCount)

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1)
      updateCart(dishId, count - 1)
    }
  }

  const increment = () => {
    setCount(count + 1)
    updateCart(dishId, count + 1)
  }

  return (
    <li key={dishId}>
      <h1>{dishName}</h1>
      <p>{`${dishCurrency} ${dishPrice}`}</p>
      <p>{dishDescription}</p>
      {dishAvailability ? (
        <div>
          <button type="button" onClick={decrement}>
            -
          </button>
          <p>{count}</p>
          <button type="button" onClick={increment}>
            +
          </button>
        </div>
      ) : (
        <p>Not available</p>
      )}
      {addonCat && addonCat.length > 0 && <p>Customizations available</p>}
      <p>{dishCalories} calories</p>
      <img src={dishImage || '/placeholder.svg'} alt="dish" />
    </li>
  )
}

export default Items
