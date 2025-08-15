import { useContext } from "react";
import CartContext from "../../contexts/CartContext";
import {Link, useNavigate} from 'react-router-dom';

function ProductCard(props) 
{
   var prod = props.product;
   const navigate = useNavigate();

  function onADCClick() {
    props.onAddToCartClick(prod);      
    navigate("/Cart");                
  }
     

return (
         <div className="col-md-4 mb-4" style={{ paddingTop: '95px'}}>
   
    
              
       <div className="card h-100">
           <img src={prod.image} className=" p-3" style={{ height: "150px", objectFit: "contain" }} alt={prod.title} />
           <div className="card-body d-flex flex-column">
               <h6 className="card-title">
                   <Link to={"/Products/" + prod.id}>{prod.title}</Link>
               </h6>
             
               <p className="card-text">${prod.price}</p>
              <p className="card-text">Category:{prod.category}</p> 
              <p className="card-text"> Rating:  {prod.rating.rate} ({prod.rating.count} reviews)</p>
               <button className="btn btn-primary btn-sm mt-auto " style={{ width: "100px" }} onClick={onADCClick}>Add to Cart</button>
           </div>
       </div>
   </div>
   
);
}

export default ProductCard;