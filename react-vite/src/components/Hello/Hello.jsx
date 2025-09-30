import './Hello.css'
import classNames from 'classnames'
import { useContext, useEffect, useRef, useState } from 'react'
import { GlobalContext } from '../../contexts/GlobalContext'

// composant  fonctionnel

// function afficherBonjour(){
//     return 'Bonjour !!!'
// }


function Hello({ nom, children, sendData}) {
    const { message } =useContext(GlobalContext)
    const numbers = [2, 3, 8, 5, 1]
    const objet = { nom: 'Wick', prenom: 'Jhon' }
    const firstname = 'Mitroglu'
    const link = 'http://www.francefootball.fr'
    const linkTarget = {
        href: 'http://www.francefootball.fr',
        target: '_blank'
    }

    const style = {
        color: 'white',
        backgroundColor: 'tomato'
    }

    const couleur = 'white'
    const bgCouleur = 'dodgerblue'

    const classes = classNames(
        'gras',
        { rouge: firstname.length % 2 == 0 },
        { bleu: firstname.length % 2 != 0 },
    )



    const personnes = [
        { id: 100, nom: 'Wick', prenom: 'John' },
        { id: 101, nom: 'Abruzzi', prenom: 'John' },
        { id: 102, nom: 'Marley', prenom: 'Bob' },
        { id: 103, nom: 'Segal', prenom: 'Steven' }
    ]

   


    function afficherTexte(event) {
        console.log(event);
        console.log(event.target.value);

    }
    // function afficherTexte(param, event) {
    //     console.log(param);
    //     console.log(event);
    //     console.log(event.target.value);

    // }

    let [value, setValue] = useState('Bonjour')
    let valeur = useRef('Bonjour')
    function updateValue(e) {
        setValue(e.target.value)

    }
    function afficherValue() {
        alert(value)
    }

    function afficherValuer() {
        alert(valeur.current.value)
    }

    let pays = useRef()

function envoyer(){
    sendData(pays.current.value)
}

    return (
        <div>
            <h2>Hooks</h2>
            <div>
                <label htmlFor="value">Valeur</label>
                <input type="text" id='value' value={value} onInput={updateValue} />
                <button onClick={afficherValue}>afficher</button>
            </div>

            <div>
                <label htmlFor="valeur">Valeur</label>
                <input type="text" id='valeur' ref={valeur} />
                <button onClick={afficherValuer}>afficher</button>
            </div>




            <h2>Props</h2>
            <h2>Hello {nom} from {children}</h2>

            <h2>Interpolation</h2>
            <ul>
                <li>{numbers[0]}</li>
                <li>{numbers["1"]}</li>
                <li>{numbers['2']}</li>
            </ul>
            <ul>
                <li>{objet.nom}</li>
                <li>{objet['prenom']}</li>
            </ul>

            <h3>Expression</h3>
            <p>{objet.nom.length}</p>
            <p>{Math.sqrt(25)}</p>
            <p>{numbers[0] % 2 == 0 ? 'pair' : 'impair'}</p>
            <p>{
                objet.nom.length % 2 == 0 ? 'pair' : 'impair'
            }</p>

            <h3>Fonction</h3>
            <p>{afficherBonjour()}</p>

            <h2>Interpolar un attribut</h2>
            <p>
                Pour les infos sportives, <a href={link}> consulter </a>
            </p>

            <p>
                Pour les infos sportives, <a {...linkTarget}> consulter </a>
            </p>

            <h3>Style</h3>

            <p style={style}>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Ipsa, reiciendis ea dolorum assumenda eius libero architecto consequuntur
                illo deserunt corporis quam quas consequatur est odio tempore,
                error alias laudantium repudiandae?
            </p>

            <p style={{ color: couleur, backgroundColor: bgCouleur }}>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Deserunt, perferendis. Rem assumenda nostrum nulla!
                Optio eum temporibus animi quas rerum, doloremque et quisquam tenetur quibusdam.
                Iste mollitia officia corporis nostrum.
            </p>

            <h2>Class</h2>
            <p className="rouge">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Et sapiente excepturi mollitia rem pariatur aperiam quis laborum adipisci sed.
                Repudiandae ab incidunt mollitia sequi minima quos blanditiis perferendis! Ad, alias.
            </p>

            <p className={firstname.length == 8 ? 'bleu' : 'rouge'}>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Necessitatibus, sunt eaque quia, fugit pariatur praesentium corrupti laborum ut nemo fugiat accusamus odit! Ipsa, molestiae.
                Ipsa odit facilis dignissimos fugit ducimus.
            </p>

            <p className={classes}>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Asperiores eum dolores eveniet, laborum aperiam necessitatibus voluptates libero alias placeat nam provident suscipit ut, c
                onsequatur eligendi incidunt voluptatem impedit dolorem at?
            </p>

            <h2>Boucles</h2>
            <ul>
                {
                    numbers.map((elt, ind) =>
                        <li key={ind}>{elt}</li>
                    )
                }
            </ul>

            <h3>Exercice</h3>
            <ul >
                {
                    personnes.map((p, ind) =>
                        <li key={p.id} > {p.nom} {p.prenom}</li>
                    )
                }
            </ul>

            <ul>
                {
                    personnes.map(({ id, nom, prenom }, ind) =>
                        <li
                            key={id}
                            className={id % 2 == 0 ? 'rouge' : 'bleu'}
                        >{prenom} {nom}
                        </li>
                    )
                }
            </ul>
            <h2>Evénements</h2>
            <button onClick={direBonjour}>
                afficher bonjour
            </button>

            <button onClick={() => direBonjour('Travolta')}>
                afficher bonjour
            </button>

            <div>
                <label htmlFor="texte">Text</label>
                <input type="text" onInput={afficherTexte} />
                {/* <input type="text" onInput={() => afficherTexte('x', event)} /> */}
            </div>

            <h2>De l'enfant au Parent</h2>
            <h2>De l'Enfant au Parent</h2>
            <div>
                <input type="text" placeholder='Pays' ref={pays} />
                <button onClick={envoyer}>
                    Envoyer au parent
                </button>
            </div>

            <h2>Récuparation de valeur glabol</h2>
            { message }

        </div>
    )

    function afficherBonjour() {
        return `Bonjour ${firstname} !!!`
    }

    function direBonjour(param = 'Doe') {
        alert(`Bonjour ${param} !!!`)
    }


}



export default Hello