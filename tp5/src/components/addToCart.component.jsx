import "../assets/style/cart.css";
import '../assets/style/app.css';
import '../assets/style/productList.css';
import '../assets/style/product.css';
import panierImg from '../assets/images/panier.jpg';

const AddToCart=({addToCart})=>{
    return (
        <div className="cart">
            <h4>Panier</h4>
             <img src={panierImg} 
                alt="ajout" 
                className="button" 
                onClick={addToCart} />
        </div>
    )

}
export default AddToCart;