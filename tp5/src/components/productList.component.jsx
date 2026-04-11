import "../assets/style/productList.css"
import ForSaleProduct from './forSale.component.jsx';
import ProductFilter from './productFilter.component.jsx';

const ProductList=({addToCart,products,filterText,setFilterText})=>{
    const filtrerProduits=products.filter(p=>
        p.name.toLowerCase().includes(filterText.toLowerCase())
    );

    return (
        <div className="productList">
            <h4>Boutique</h4>
            <ProductFilter filterText={filterText} setFilterText={setFilterText}/>
            <ForSaleProduct addToCart={addToCart} products={filtrerProduits}/>  
            
        </div>
    )
}

export default ProductList;