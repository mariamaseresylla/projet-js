
import '../assets/style/app.css';
import currencies from "../data/currencies.js";
import Currency from "./currency.jsx";
import CurrencyWithInput from './currencyWithInput.jsx'

import { useState,useEffect,useRef } from 'react';
const ConvertAppV3=()=>{
    const [euro,setEuro]= useState('1');
    const [currenciesList, setcurrencies]= useState([]);
   // const  inputRef= useRef(null);
    useEffect(()=>{
        setcurrencies(currencies);
    },[])
          
    const currencyComponents= currenciesList.map(current=>
                        <CurrencyWithInput
                            key= {current.code}
                                {... current}
                                euro={parseFloat(euro)}
                                setEuro={setEuro}

                            />
                        )
                        
    
    return (
        <div className='app'>
            {currencyComponents}</div>
  
    

    )
}

export default ConvertAppV3;