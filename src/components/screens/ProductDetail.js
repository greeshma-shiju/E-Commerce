// import { useParams } from "react-router-dom";
import { useState , useEffect, useContext  } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CartContext from "../../contexts/CartContext";
function ProductDetail() {
    const Params = useParams();
    const ProdId = Params.ProductId;
    const [Product, setProduct] =useState([]);
   
     const { addToCart } = useContext(CartContext);
     const navigate = useNavigate();

    function loadProductById()
       {
        
          fetch('https://fakestoreapi.com/products/' + ProdId).then((response)=>{
             response.json().then((data) => {
                setProduct(data);
              
                 }).catch(error =>{
                  console.log(error)
                 })

            }).catch(error =>{
               console.log(error)
            })
       }
       useEffect(() => {
            loadProductById();
         },[ProdId]);

          function handleAddToCart() {
        addToCart(Product);
         navigate("/Cart");
  }

    return (
   <div className="container mt-5"style={{ paddingTop: '45px'}}>
       <div className="row">
           <div className="col-md-6 text-center">
               <img
                   src={Product.image}
                   alt={Product.title}
                   className=" p-3 border rounded"
                   style={{ maxHeight: "300px", objectFit: "contain" }}
               />
           </div>
           <div className="col-md-6 d-flex flex-column">
               <h6 className="text-muted">Category:{Product.category}</h6>
               <h2 className="mb-3">{Product.title}</h2>
               <p>Price: ${Product.price}</p>
               
               <p>{Product.description}</p>
               <button className="btn btn-success mt-auto mb-5 w-50"onClick={handleAddToCart}>Add to Cart</button>
           </div>
       </div>
   </div>
);
}

export default ProductDetail;