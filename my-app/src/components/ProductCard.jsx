import { Link } from "react-router-dom"

function ProductCard({product}){

return(

<div style={{
border:"1px solid #ddd",
padding:"15px",
borderRadius:"10px"
}}>

<img
src={product.image}
style={{width:"100%",height:"200px",objectFit:"cover"}}
/>

<h3>{product.name}</h3>

<p>${product.price}</p>

<Link to={`/product/${product.id}`}>

<button>View Details</button>

</Link>

</div>

)

}

export default ProductCard