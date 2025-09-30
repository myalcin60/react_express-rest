import { useState } from "react"
import personneSchema from "../validators/personne.validator.js";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "../../axios.config.js";

export default function PersonneAdd({ onSendData }) {
    console.log('component');
    // handleSubmit : gérer la soumission du formulaire (en évitant le re-render)
    // register : permet de mapper les inputs et les clés du schéma de validation
    const { handleSubmit, register, formState: { errors, isValid, isSubmitSuccessful }, reset } = useForm({
        resolver: yupResolver(personneSchema),
        mode: "onChange"
    })

    function ajouterPersonne(formData) {
        axios
            .post(`/personnes`, formData)
            .then(res => onSendData(res.data))
        reset()
        // reset({ nom: 'Doe', prenom: '', age: '' })

    }
   
    return (
        <div>
            <h3>Ajouter une nouvelle personne</h3>
            {isSubmitSuccessful && <div className="alert alert-primary" role="alert">
                Personne ajoutée avec succès
            </div>}
            <form onSubmit={handleSubmit(ajouterPersonne)}>
                <div>
                    <label htmlFor="nom">Nom</label>
                    <input type="text" id="nom" {...register('nom')} />
                    {errors.nom && <span className="alert alert-danger">{errors.nom.message} </span>}

                </div>
                <div>
                    <label htmlFor="prenom">Prénom</label>
                    <input type="text" id="prenom"    {...register('prenom')} />
                    {errors.prenom && <span className="alert alert-danger ">{errors.prenom.message} </span>}

                </div>
                <div>
                    <label htmlFor="age">Âge</label>
                    <input type="number" id="age"  {...register('age')} />
                    {errors.age && <span className="alert alert-danger">{errors.age.message} </span>}

                </div>
                <div>
                    <button disabled={!isValid}>
                        Ajouter
                    </button>
                </div>
            </form>
        </div>
    )
}