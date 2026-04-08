//fichier currency.jsx
//import '../assets/style/app.css';
import '../assets/style/currency.css'
const Currency= ({code,symbol,rate,euro})=>{
    const value = euro * rate;
    return (
        <div   className="currency">
            {value.toFixed(2)} {symbol}
        </div>
    )


}
export default Currency;