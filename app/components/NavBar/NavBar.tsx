import Link from "next/link";
import styles from './Navbar.module.css';

export default function Navbar(){
    return (
        <header className={styles['header']}>
            <div className={styles['header-container']}>
                <div className={styles['logo-container']}>
                    <label className={styles['logo']}>Lemonade Stand</label>
                </div>
                <nav className={styles['links-container']}>
                    <Link href="/">Home</Link>
                    <Link href="/shop">Shop</Link>
                    <Link href="/cart">Cart</Link>
                    <Link href="/checkout">Checkout</Link>
                </nav>
            </div>
        </header>
    )
}