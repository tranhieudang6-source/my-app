import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function Cart() {

  const { cart } = useContext(CartContext)

  return (
    <div style={{ padding: "40px" }}>
      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item, index) => (
          <div key={index}>
            <img src={item.image} width="100" />
            <h3>{item.name}</h3>
            <p>${item.price}</p>
          </div>
        ))
      )}
    </div>
  )
}

export default Cart