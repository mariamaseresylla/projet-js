//fichier convertAppV1

import '../assets/style/app.css';
import currencies from "../data/currencies.js";
import Currency from "../components/currency.jsx";

import { useState,useEffect,useRef } from 'react';
const ConverAppV1=()=>{
    const [euro,setEuro]= useState('1');
    const [currenciesList, setcurrencies]= useState([]);
    useEffect(()=>{
        setcurrencies(currencies);
    },[])

    return (
        <div className='convertApp'>
    {      
     currenciesList.map(current=>(
     <currency
        key= {current.code}
            {... current}
            euro={parseFloat(euro)}
         />
    ))
    }
    const  my ref= useRef(null)
    <input type="text" />

    </div>
    )
}

export default ConverAppV1;