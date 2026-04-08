//fichier convertAppV1

import '../assets/style/app.css';
import currencies from "../data/currencies.js";
import Currency from "./currency.jsx";


import { useState,useEffect,useRef } from 'react';
const ConvertAppV1=()=>{
    const [euro,setEuro]= useState('1');
    const [currenciesList, setcurrencies]= useState([]);
    const  inputRef= useRef(null);
    useEffect(()=>{
        setcurrencies(currencies);
    },[])
    
     const handleClick=()=>{
        setEuro(inputRef.current.value|| "0")
    };
    return (
        <div className='app'>
            <div className=' converter'>
                <div className='controls'>
                    <input type="text"  ref={inputRef}/>
                    <button onClick={handleClick}>OK</button>
                </div>
                <div className='currencies'>
                    {      
                        currenciesList.map(current=>(
                        <Currency
                            key= {current.code}
                                {... current}
                                euro={parseFloat(euro)||0}
                            />
                        ))
                        }

                </div>
            </div>
    
   
        </div>
    )
}

export default ConvertAppV1;