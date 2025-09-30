import { useEffect, useRef, useState } from 'react'
import Controls from '../components/Controls'


export default function Compteur() {

    // let num= 0
    let [num, setNum] = useState(0)
    let [signe, setSigne] = useState('Null')
    let [couleur, setCouleur] = useState('yellow')
    // let [step, setStep] = useState(1)
    let step = useRef(1)
    useEffect(() => {
        if (num > 0) {
            setSigne('Positif')
            setCouleur('blue')
        } else if (num < 0) {
            setSigne('Négatif')
            setCouleur('red')
        } else {
            setSigne('Nul')
            setCouleur('yellow')
        }

    }, [num])

    // function updateValue(e) {
    //    setStep(e.target.value)

    // }

    useEffect(() => {
        step.current.value = 1
    }, [])

    let operation = ['-', '+']

    function counter(op) {
        if (op == '+') {
            const number = num + (1 * step.current.value)
            setNum(number)
        }
        else {
            const number = num - (1 * step.current.value)
            setNum(number)
        }

    }

    return (

        <div>
            <h2 style={{ color: couleur }}>Compteur : signe = {signe}</h2>
            Step : <input type="number" ref={step} />
            <span style={{ color: couleur }}>{num} </span>
            {
                operation.map(op =>
                    <Controls op={op} onSendOp={counter} />

                )
            }
        </div>

        // <div className="counter">

        //     <h2 style={{ color: couleur }}>Compteur : signe = {signe}</h2>
        //     {/* Number : <input type="number" value={step} onInput={updateValue} /> */}
        //     {/* Step : <input type="number"ref={step}  defaultValue={1}/> */}
        //     Step : <input type="number" ref={step}  />
        //     <button onClick={() => counter('-')}>-</button>
        //     <span style={{ color: couleur }}>{num} </span>
        //     <button onClick={() => counter('+')}>+</button>
        // </div>

    )

}


// import { useState } from "react";

// export default function Compteur() {
//     // let counter = 0
//     let [counter, setCounter] = useState(0)
//     function decrementer() {
//         // counter--
//         setCounter(counter - 1)

//     }
//     function incrementer() {
//         // counter++
//         setCounter(counter + 1)
//     }

//     return (
//         <>
//             <button onClick={decrementer}>-</button>
//             <span>{counter}</span>
//             <button onClick={incrementer}>+</button>
//         </>
//     )
// }