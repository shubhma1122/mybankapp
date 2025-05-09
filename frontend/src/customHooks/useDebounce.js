import { useState , useEffect, useRef } from "react";


const useDebounce=(value,CB=()=>{} ,delay=400)=>
{
    const [debouncedValue , setDebouncedValue]=useState("");
    const timer=useRef();

    useEffect(()=>
    {

        return () => {

        }
    })


    return debouncedValue;
}