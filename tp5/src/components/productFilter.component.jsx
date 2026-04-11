import '../assets/style/productList.css';
import Product from './product.component.jsx';
const ProductFilter=({filterText,setFilterText})=>{
    return (
    <div className='filter'>
        <input  id='filtre'
         type="text" 
         placeholder="filtrer les produits"
         value={filterText}
         onChange={e=>setFilterText(e.target.value)}
        />
    </div>

  );
}
export default ProductFilter;