import products from "../data/products"
import ProductCard from "../components/ProductCard"

function Products(){

return(

<div style={{padding:"30px"}}>

<h2>All Watches</h2>

<div style={{
display:"grid",
gridTemplateColumns:"repeat(3,1fr)",
gap:"20px"
}}>

{products.map((p)=>(
<ProductCard key={p.id} product={p}/>
))}

</div>

</div>

)

}

export default Products