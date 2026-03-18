'use client'
import styles from './CartItem.module.css';
import { useEffect } from 'react';

export default function CartItem({drink: drink}: any){
    useEffect(() => {
        console.log('CartItem drink: ', drink)
    }, [])
    return (
        <div className={styles.cartItem}>
            <h3 className={styles.title}>{drink.drink.strDrink}</h3>
            <span className={styles.quantity}>Qty: {drink.quantity}</span>
            <div className={styles.controls}>
                <button className={styles.btn}>-</button>
                <button className={styles.btn}>+</button>
            </div>
        </div>
    )
}