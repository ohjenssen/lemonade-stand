'use client'
import CartItem from "@/app/components/CartItem/CartItem";
import { useSelector } from "react-redux";

export default function Cart(){
    const cart = useSelector((state: any) => state.cart.value);
    console.log(cart);
    return (
        <div>
            
            {cart.map((drink: any) => (
                <CartItem drink={drink} key={drink.idDrink}/>
            ))}
        </div>
    )
}