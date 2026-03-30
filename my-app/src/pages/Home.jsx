import { Link } from "react-router-dom"

function Home(){

return(

<div style={{textAlign:"center",padding:"80px"}}>

<h1>Luxury Watch Collection</h1>

<p>Discover the best watches</p>

<Link to="/products">

<button style={{padding:"10px 20px"}}>

Shop Now

</button>

</Link>

</div>

)

}

export default Home