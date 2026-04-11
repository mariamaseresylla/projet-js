import "../assets/style/product.css"
import AddToCart from "./addToCart.component.jsx";
import products from "../data/products.js"
const Product=(props)=>{
    return(
        <div className="product">
            <div className="info">
                <div className="name">{props.name}</div>
                <div className="description">{props.description}</div>
                <div className="weight">{props.weight}</div>
            </div>
                 <div className="imageProduit">
                <img src={props.image} alt={props.name} />
            </div>
            <div className="stock">qté {props.stock}</div>
            <div className="price">{props.price}</div>
            <AddToCart addToCart={()=>props.addToCart(props)}/>
        </div>
    );

};
export default Product