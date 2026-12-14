import { useEffect } from "react"

export const useLocalStorage = (clave, valor) =>{
    useEffect (() => {
        localStorage.setItem(clave, JSON.stringify(valor));
    }, [clave, valor]);
};