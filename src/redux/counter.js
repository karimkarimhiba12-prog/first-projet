import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset, increase, decrease } from "../store/actions";
export default function Counter(){
    const dispatch = useDispatch();
    const count = useSelector((store)=>store.count)
    const [amount, setAmount] = useState(0);
    const buttonStyle = {
        padding: '10px 16px',
        margin: '0 8px',
        background: '#1976d2',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
      };

      function handleIncrease(val){
        dispatch(increase(val))
      }
      function handleDecrease(val){
        dispatch(decrease(val))
      }

      function handleIncrement(){
        dispatch(increment())
      }

      function handleDecrement(){
        dispatch(decrement())
      }

      function handleReset(){
        dispatch(reset());
      }
    return(
        <div style={{ marginTop: 40, textAlign: "center" }}>
        <h1>Redux Counter Demo</h1>
        <h2>{count}</h2>
        <button onClick={() => handleIncrement()}>Increment</button>
        <button onClick={() => handleIncrease(amount)}>Increase</button>
        <input type='number' value={amount} onChange={(e)=>setAmount(e.target.value)}/>
        <button onClick={() => handleDecrement()} style={{ margin: "0 8px"}}>Decrease</button>
        <button onClick={() => handleDecrease(amount)} style={{ margin: "0 8px"}}>Decrement</button>
        <button onClick={() => handleReset()}>Reset</button>
      </div>       
    )
}