import { useState } from "react"

export default function Calculette() {
    let [resultat, setResultat] =useState(0)
    let [valeur1, setValeur1] = useState(0)
    let [valeur2, setValeur2] = useState(0)

    function affecterValeur(event) {
        if (event.target.name == "valeur1") {
            return valeur1 = Number(event.target.value)
        }
        return valeur2 = Number(event.target.value)
    }
    function calculer(op) {
        if (!isNaN(valeur1) && !isNaN(valeur2)) {
            console.log(eval(valeur1 + op + valeur2));
            resultat = eval(valeur1 + op + valeur2)
            setResultat(resultat)
           
        } else {
            console.error("Valeurs non numériques non acceptées");

        }
    }
    return (
        <div>
            <h2>Calculette</h2>
            Valeur 1 : <input type="number" name="valeur1" onInput={affecterValeur} />
            Valeur 2 : <input type="number" name="valeur2" onInput={affecterValeur} />
            <button onClick={() => calculer('+')}>+</button>
            <button onClick={() => calculer('-')}>-</button>
            <button onClick={() => calculer('*')}>*</button>
            <button onClick={() => calculer('/')}>/</button>

            <div>
                <h3>Resultat</h3>
                {resultat}
            </div>
        </div>
    )
}