import '../assets/style/product.css';
import '../assets/style/cart.css';
import poubelle from '../assets/images/poubelle.jpg';
const ProductInCart = ({id,name, image, quantity,miseAjourQuantity,supprimerdansPanier}) => {
    return (
        <div className="product">
            <div className="info">
            <div className="name">{name}</div>
            </div>
            <div className="imageProduit">
            <img src={image} alt={name} />
            </div>
            <input type="number" 
            value={quantity} 
            min="1" onChange={e => miseAjourQuantity(id,parseInt(e.target.value))} />
            <img src={poubelle} alt="supprimer" className="button"
            onClick={()=>supprimerdansPanier(id)} />
        </div>
    );
}
export default ProductInCart;