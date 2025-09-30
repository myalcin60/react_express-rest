import axios from "../../axios.config.js";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function PersonneDetails() {
    const { id } = useParams()
    const navigate = useNavigate()
    let [personne, setPersonne] = useState({})
    useEffect(() => {
        axios.get(`/personnes/${id}`)
            .then(res => setPersonne(res.data))
    }, [])


    return (
        <div>
            <h2>Détails Personne : {id} </h2>
            {!personne && <p>Aucune personne trouvée</p>}
            {personne &&
                <ul>
                    <li>Nom : {personne.nom}</li>
                    <li>Prenom: {personne.prenom}</li>
                    <li>Age : {personne.age}</li>
                </ul>
            }
            <div>
                <button onClick={() => navigate('/personne')}>
                    Retour à la liste des personnes
                    </button>
            </div>
        </div>
    )
}