//fichier convertAppV1

import '../assets/style/app.css';
import currencies from "../data/currencies.js";
import Currency from "../components/currency.jsx";

import { useState,useEffect } from 'react';
const ConverAppV1=()=>{
    const [euro,setEuro]= useState('1');
    const [currenciesList, setcurrencies]= useState([]);
    useEffect(()=>{
        setcurrencies(currencies);
    },[])
    return (
        <div className='convertApp'>coucou
        <Currency>
            
        </Currency>
             </div>
    )
}

export default ConverAppV1;