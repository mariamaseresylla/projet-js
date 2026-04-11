import "../assets/style/cart.css";
import '../assets/style/app.css';
import '../assets/style/productList.css';
import '../assets/style/product.css';
import panierImg from '../assets/images/panier.jpg';

const AddToCart=({addToCart})=>{
    return (
             <img src={panierImg} 
                alt="ajout" 
                className="button" 
                onClick={addToCart} />
    )

}
export default AddToCart;