'use client'
import styles from './LemonStore.module.css';
import { useSelector, useDispatch } from 'react-redux';
import { sellLemonade, buyLemon } from '@/app/store/features/lemonSlice';

export default function LemonStore(){
    const value = useSelector((state: any) => state.lemon.value);
    const dispatch = useDispatch();

    return (
        <div className='container'>
            <div className={styles['profits-container']}>
            <label className={styles['profits']}>Profits: {value}</label>
                <div className={styles['btn-container']}>
                    <button onClick={() => dispatch(buyLemon())} className={styles['lemon-btn']}>Buy lemons</button>
                    <button onClick={() => dispatch(sellLemonade())} className={styles['lemon-btn']}>Sell lemonade</button>
                </div>
            </div>
        </div>
    )
}