import '../assets/style/cart.css';
const TotalCart=({prixTotal})=>{
    return (
    <div className='total'>
        total commande: 
        <strong><span className='maclasse'> {prixTotal}€</span></strong>
    </div>

  );
}
export default TotalCart;