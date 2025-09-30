import { useEffect, useRef, useState } from 'react'
import Touche from '../components/Touche'


export default function Clavier() {

    let lettres = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k',
        'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y',
        'z']
    let [display, setDisplay] = useState('')


    return (
        <div>
            <h2>Clavier virtuel</h2>
            <textarea value={display}></textarea>
            <div className='d-flex flex-wrap gap-2 mt-3 bg-dark  p-3 rounded-3' style={{ maxWidth: '400px' }}>
                {
                    lettres.map(lettre =>

                        <Touche lettre={lettre} onSendLettre={(v) => setDisplay(display + v)} />
                    )
                }

            </div>


        </div>
    )

}