'use client'

import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "@/app/store/features/cartSlice";

export default function Checkout(){
    const cart = useSelector((state: any) => state.cart.value);
    const dispatch = useDispatch();
    const [hasOrdered, setHasOrdered] = useState(false);

    useEffect(() => {
        if(cart.length > 0){
            setHasOrdered(true);
            dispatch(clearCart());
        }
    }, [cart.length, dispatch]);

    return (
        <div>
            <h1>{hasOrdered ? 'Ordered!' : 'Your cart is empty.'}</h1>
            <Link href="/shop">Back to shop</Link>
        </div>
    )
}