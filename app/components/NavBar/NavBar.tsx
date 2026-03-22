"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import styles from './Navbar.module.css';

export default function Navbar(){
    const cartItems = useSelector((state: any) => state.cart.value);
    const cartCount = cartItems.length;

    return (
        <header className={styles['header']}>
            <div className={styles['header-container']}>
                <div className={styles['logo-container']}>
                    <label className={styles['logo']}>Lemonade Stand</label>
                </div>
                <nav className={styles['links-container']}>
                    <Link href="/">Home</Link>
                    <Link href="/shop">Shop</Link>
                    <div className={styles['cart-container']}>
                      <Link href="/cart">Cart</Link>
                      {cartCount > 0 && (
                        <label className={styles['container-items']}>{cartCount}</label>
                      )}
                    </div>
                </nav>
            </div>
        </header>
    )
}