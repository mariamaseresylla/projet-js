import '../assets/style/app.css';
import '../assets/style/cart.css';
import '../assets/style/productList.css';
import '../assets/style/product.css';
import Product from "./product.component.jsx";

const ForSaleProduct = ({addToCart,products}) => {
    const productComponent=products.map(obj=>
        <Product 
        id={obj.id} 
        name={obj.name} 
        weight={obj.weight}
        description={obj.description}
        image={obj.image}
        price={obj.price}
        stock={obj.stock}
        key={obj.id}
        addToCart={addToCart}
        />
    )
    return (
    <div className='productsZone'>
        {productComponent}
    </div>

  );
}
export default ForSaleProduct;