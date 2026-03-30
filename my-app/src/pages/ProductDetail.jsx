import { useParams } from "react-router-dom"
import { useContext } from "react"

import products from "../data/products"
import { CartContext } from "../context/CartContext"

function ProductDetail(){

  const { id } = useParams()

  const { addToCart } = useContext(CartContext)

  const product = products.find((p) => p.id == id)

  return(

    <div style={{padding:"40px"}}>

      <img src={product.image} width="300" />

      <h2>{product.name}</h2>

      <h3>${product.price}</h3>

      <p>{product.description}</p>

      <button
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>

    </div>

  )
}

export default ProductDetail