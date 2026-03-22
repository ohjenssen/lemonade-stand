'use client'
import { decreaseQuantity, increaseQuantity } from '@/app/store/features/cartSlice';
import styles from './CartItem.module.css';
import { useDispatch } from 'react-redux';

export default function CartItem({drink: drink}: any){
    const dispatch = useDispatch();

    return (
        <div className={styles.cartItem}>
            <h3 className={styles.title}>{drink.drink.strDrink}</h3>
            <span className={styles.quantity}>Qty: {drink.quantity}</span>
            <div className={styles.controls}>
                <button onClick={() => dispatch(decreaseQuantity(drink.drink.idDrink))} className={styles.btn}>-</button>
                <button onClick={() => dispatch(increaseQuantity(drink.drink.idDrink))} className={styles.btn}>+</button>
            </div>
        </div>
    )
}