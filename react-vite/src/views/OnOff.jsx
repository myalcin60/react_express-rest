import { useState } from "react"

export default function OnOff() {

    let [disabled, setDisabled] = useState(true)
    function changerEtat() {
        setDisabled(!disabled)
    }
    return (
        <>
            <button onClick={changerEtat} disabled={disabled }>{!disabled ? 'On' : 'Off'}</button>
            <button onClick={changerEtat} disabled={!disabled}>{disabled ? 'On' : 'Off'}</button>
        </>
    )
}