import { useState } from "react"

function Random() {

    const [RN, setRN] = useState("0")
    const [desc,setDesc]=useState("No Number Generated Yet!")
    function changeRN() {
        setRN(Math.floor(Math.random() * 100) + 1)
        setDesc("")
    }
    function resetRN(){
        setRN("0")
        setDesc("No Number Generated Yet!")
    }
    return (
        <>
            <div className="Random">
                <h1 className="RN__Head">Random Number Generator</h1>
                <h1 className="RN__main">Random Number is {RN}</h1>
                <p className="RN__description">{desc}</p>
                <button className="RN__button" onClick={changeRN}>Random</button>
                <br/>
                <button className="RN__button" onClick={resetRN}>Reset</button>
            </div>
        </>
    )
}
export default Random