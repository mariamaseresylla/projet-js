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
  return (
    <div>
      <ProductList 
        addToCart={addToCart} 
        products={products}
      />
     </div>
  );
}
export default App;
