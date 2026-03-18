'use client'
import ProductCard from "@/app/components/ProductCard/ProductCard";
import { addToCart } from "@/app/store/features/cartSlice";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

export default function Shop(){
    const [drinks, setDrinks] = useState([]);

    useEffect(() => {
        async function getData(){
            const response = await fetch('https://www.thecocktaildb.com/api/json/v1/1/search.php?s=lemon');
            const data = await response.json();
            setDrinks(data.drinks);
        }
        getData();
    }, [])

    const dispatch = useDispatch();
    function handleAddToCart(drink: any){
        dispatch(addToCart(drink));
    }

    return (
        <div>
            <h1>Menu</h1>
            <div className="menu-section">
                {drinks.map((drink: any) => (
                    <ProductCard 
                        key={drink.idDrink}   
                        drink={drink} 
                        // onAddToCart={() => dispatch(addToCart(drink))}
                        onAddToCart={() => handleAddToCart(drink)}
                    />
                ))}
            </div>
        </div>
    )
}