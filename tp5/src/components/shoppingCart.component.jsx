import TotalCart from "./totalCart.component.jsx";
import '../assets/style/cart.css';
import ProductInCart from "./productInCart.component.jsx";

const ShoppingCart=({cart,miseAjourQuantity,poidsTotal,prixTotal,supprimerdansPanier} )=>{
    const cartComponents=cart.map(elm=>
    <ProductInCart 
      key={elm.id}
      id={elm.id}
      name={elm.name}
      image={elm.image}
      quantity={elm.quantity}
      miseAjourQuantity={miseAjourQuantity}
      supprimerdansPanier={supprimerdansPanier}
    />
  );
 return (
    <div className="cart">
        <span className="weight">poids total {poidsTotal} </span>
        <h4>Panier</h4>
        {cartComponents}
        <TotalCart prixTotal={prixTotal}/>
    </div>

  );
}
export default ShoppingCart;


