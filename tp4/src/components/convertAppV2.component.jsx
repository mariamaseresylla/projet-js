//fichier convertAppV1

import '../assets/style/app.css';
import currencies from "../data/currencies.js";
import Currency from "./currency.jsx";


import { useState,useEffect,useRef } from 'react';
const ConvertAppV2=()=>{
    const [euro,setEuro]= useState('1');
    const [currenciesList, setcurrencies]= useState([]);
   // const  inputRef= useRef(null);
    useEffect(()=>{
        setcurrencies(currencies);
    },[])
          
    const currencyComponents= currenciesList.map(current=>
                        <Currency
                            key= {current.code}
                                {... current}
                                euro={parseFloat(euro)}
                            />
                        )
                        
    
    return (
        <div className='app'>
            <input type='text' value={euro} onChange={e=>setEuro(e.target.value)}/>€
            {currencyComponents}</div>
  
    

    )
}

export default ConvertAppV2;