'use client'
import { useSelector } from "react-redux";

export default function Home() {
  const count = useSelector((state: any) => state.counter.value);
  return (
    <div>
      Home
    </div>
  );
}
