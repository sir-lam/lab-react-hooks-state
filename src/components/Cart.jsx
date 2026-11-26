import React from 'react'

const Cart = ({ items = [] }) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div>
      <h2>Shopping Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {item.name} is in your cart.
              {item.quantity > 1 && ` (x${item.quantity})`}
            </li>
          ))}
        </ul>
      )}
      <p>
        <strong>Total items: {totalItems}</strong>
      </p>
    </div>
  )
}

export default Cart