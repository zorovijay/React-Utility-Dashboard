
import { useState } from "react"

function Counter() {
    const [count, setCount] = useState("0")
    const [desc, setDesc] = useState("No Number Generated Yet!")
    function increment() {
        setCount(Number(count) + 1)
        setDesc("")
    }
    function decrement() {
        if (Number(count) === 0) {
            setDesc("No Number Generated Yet!")
        }
        else{
            setCount(Number(count) - 1)
            setDesc("")
        }
    }
    function reset() {
        setCount("0")
        setDesc("No Number Generated Yet!")
    }
    return (
        <>
            <div className="Counter">
                <h1 className="Counter__head">Counter App</h1>
                <h1 className="Counter__count">The Number is {count}</h1>
                <p className="Counter__description">{desc}</p>
                <>
                    <label>Increment</label>
                    <button className="Counter__button" onClick={increment}>+</button>
                </>
                <br />
                <>
                    <label>Decrement</label>
                    <button className="Counter__button" onClick={decrement}>-</button>
                </>
                <br />
                <button className="Counter__button" onClick={reset}>Reset</button>
            </div>
        </>
    )
}
export default Counter