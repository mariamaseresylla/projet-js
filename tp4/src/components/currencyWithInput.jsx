import '../assets/style/currency.css';
import { useEffect, useState } from 'react';
const CurrencyWithInput = ({code,rate,symbol,euro,setEuro}) => {
    const [value,setValue] =useState((euro*rate).toFixed(3));
    const handleChange=e=>{
        setValue(e.target.value);
        setEuro(e.target.value/rate);
    }
    useEffect(()=>{
        setValue((euro*rate).toFixed(2))
    },[euro]);
    return (
    <div className='currency'>
        <input type="text" value={value} onChange={handleChange} />
        {symbol}
    </div>
  );

}
export default CurrencyWithInput;