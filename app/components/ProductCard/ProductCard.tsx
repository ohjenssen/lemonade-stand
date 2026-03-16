'use client'
import { useSelector,  useDispatch } from "react-redux";
import { increment, decrement, incrementByAmount } from '@/app/store/features/counterSlice';

export default function ProductCard(){
  const count = useSelector((state: any) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(incrementByAmount(5))}>Increment by 5</button>
    </div>
  );
}