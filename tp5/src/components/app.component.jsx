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
