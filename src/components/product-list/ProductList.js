

import ProductCard from "../product-card/ProductCard";
import CartView from "./CartView";
import { useState ,useEffect,useContext} from "react"
import CartContext from "../../contexts/CartContext"
const ProductList = () => {

    
   const[productList,setproductList] = useState([]); 

    const { addToCart } = useContext(CartContext);



    useEffect(() => {
  fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => setproductList(data));
}, []); 

   
return (
    
   <div className="container-fluid mt-4"  style={{ backgroundColor: '#f5f5f5' }}>
       <div className="row">
           {
               productList.map((p) => (
              
                  <ProductCard key={p.id} product={p} onAddToCartClick={addToCart} />
               
               
               ))
           }
       </div>
   </div>

);
}

export default ProductList;
