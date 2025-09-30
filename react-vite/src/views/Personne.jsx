import { Link } from "react-router-dom"
import PersonneAdd from "../components/PersonneAdd"
import { useEffect, useState, useNavigate } from "react";
import axios from "../../axios.config.js";


export default function Personne() {
    const [personnes, setPersonnes] = useState([
        // { id: 1, nom: 'Wick', prenom: 'John', age: 45 },
        // { id: 2, nom: 'Dalton', prenom: 'Jack', age: 40 },
        // { id: 3, nom: 'Dupont', prenom: 'Sophie', age: 30 }
    ]);

    const [erreur, setErreur] = useState()
    useEffect(() => {
        axios
            .get(`/personnes`)
            .then(res => setPersonnes(res.data))
            .catch(() => setErreur("Liste temporairement indisponible"))
        // axios({
        //     url: `/personnes`,
        //     method: 'GET'
        // })
        //     .then(res => setPersonnes(res.data))
    }, [])

    function supprimerPersonne(id) {
        axios
            .delete(`/personnes/${id}`)
            .then(() => setPersonnes(personnes.filter(p => p.id != id)))

        //ou bien faire un get

        // axios
        //     .delete(`/personnes/${id}`)
        //     .then(() => axios .get(`/personnes`)
        //         .then(res => setPersonnes(res.data)))

    }
    function ajouterPersonne(p) {

        setPersonnes(
            [
                ...personnes,
                p
            ]
        )
    }
    return (
        <div>
            <h2>Gestion des personnes</h2>
            <PersonneAdd onSendData={ajouterPersonne} />
            <h2>Liste des personnes</h2>
            <ul>
                {!erreur &&
                    personnes.map((p, ind) =>
                        <li key={p.id}>
                            {p.prenom} {p.nom}&nbsp;
                            <Link to={`/personne/${p.id}`}>
                                Détails
                            </Link>&nbsp;
                            <button onClick={() => supprimerPersonne(p.id)}>Supprimer</button>
                        </li>
                    )
                }
            </ul>
            {erreur && <p>{erreur}</p>}

        </div>
    )
}