'use client'
import CartItem from "@/app/components/CartItem/CartItem";
import { useState } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";

export default function Cart(){
    const cart = useSelector((state: any) => state.cart.value);

    const itemMap = new Map();
    // Map er noe innebygd i JavaScript, 
    // har mange smarte metoder, du brukte det i GrantOne praksis

    cart.forEach((drink: any) => {
        const id = drink.idDrink;
        // bare få tak i id

        if(itemMap.has(id)){ // Sjekk om id'en eksisterer i kartet
            itemMap.get(id).quantity += 1; // hvis den eksisterer så tar vi tak i mappet med samme id og øker kvantiteten
        } else {
            itemMap.set(id, {quantity: 1, drink}); // hvis den ikke er der fra før, så legg den til (dette er da det som skjer første gang man legger til en drink)
        }
    })

    const newCart = Array.from(itemMap.values());

    return (
        <div>
            
            {newCart.map((drink: any) => (
                <CartItem drink={drink} key={drink.idDrink} />
            ))}

            {newCart.length > 0 &&
            <div className='checkout-container'>
              <Link href="/checkout" className="checkout-btn">Go to checkout</Link>
            </div>
            }
        </div>
    )
}