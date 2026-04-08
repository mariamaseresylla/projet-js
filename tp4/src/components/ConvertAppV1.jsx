import '../assets/style/app.css';
import currencies from "../data/currencies.js";
import { useState,useEffect } from 'react';
const converAppV1=()=>{
    const [euro,setMonnaie]= useState('1');
    const [currencie, setcurrencies]= useState([]);
    useEffect(()=>{
        setcurrencies(currencies)
    })
    return (
        <div>coucou </div>
    )
}

export default converAppV1;