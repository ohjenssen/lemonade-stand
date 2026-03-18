'use client'
import styles from './ProductCard.module.css';

export default function ProductCard({ drink, onAddToCart }: any) {
  return (
    <div className={styles['product-card']}>
      <div className={styles['product-image-wrapper']}>
        <img 
          src={drink.strDrinkThumb} 
          alt={drink.strDrink}
          className={styles['product-image']}
        />
      </div>

      <div className={styles['product-content']}>
        <h3 className={styles['product-title']}>{drink.strDrink}</h3>
        <button className={styles['add-button']} onClick={onAddToCart}>Legg til i handlekurv</button>
      </div>
    </div>
  );
}