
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