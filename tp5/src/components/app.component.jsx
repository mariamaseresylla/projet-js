import '../assets/style/app.css';
import '../assets/style/cart.css';
import '../assets/style/productList.css';
import '../assets/style/product.css';
import productsData from '../data/products.js';
import ProductList from "./productList.component.jsx";
import ShoppingCart from "./shoppingCart.component.jsx";
import { useEffect, useState } from "react";
const App = () => {
  const [cart,setCart]=useState([]);
  const[products,setProducts]=useState([]);
  useEffect(()=>{
                  setProducts(productsData);
                },[]);
  const [filterText,setFilterText]=useState('');
  const poidsTotal=cart.reduce((acc,elm)=>acc+elm.weight*elm.quantity,0);
  const prixTotal=cart.reduce((acc,elm)=>acc+elm.price*elm.quantity,0);


  
  const addToCart=(product)=>{
    if(product.stock===0)
        return;
    setProducts(products.map(p=>p.id===product.id?{...p,stock:p.stock-1}:p));
    const existProduit=cart.find(elm=>elm.id===product.id);

      if(existProduit)
      {
        setCart(cart.map(elm=>elm.id===product.id ? {...elm,quantity: elm.quantity+1}:elm));
      }
      else
      {
        setCart([...cart,{...product,quantity:1}]);
      }
  }
   const miseAjourQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) return;
    const product = cart.find(elm => elm.id === id);
    const diff = newQuantity - product.quantity;
    const productInStock = products.find(p => p.id === id);
    
    if (productInStock.stock - diff < 0) return;
    
    setProducts(products.map(p =>
        p.id === id ? {...p, stock: p.stock - diff} : p
    ));
    setCart(cart.map(elm =>
        elm.id === id ? {...elm, quantity: newQuantity} : elm
    ));
}
const supprimerdansPanier=(id)=>
{
  const product=cart.find(elm=>elm.id===id);
  setProducts(products.map(p=>p.id===id?{...p,stock:p.stock+product.quantity}:p));
  setCart(cart.filter(elm=>elm.id!==id));
}
  return (
    <div>
      <ProductList 
        addToCart={addToCart} 
        products={products}
         filterText={filterText}
        setFilterText={setFilterText}
      />
      <ShoppingCart cart={cart} 
                    miseAjourQuantity={miseAjourQuantity} 
                    poidsTotal={poidsTotal}
      prixTotal={prixTotal}
      supprimerdansPanier={supprimerdansPanier}/>
     </div>
  );
}
export default App;
