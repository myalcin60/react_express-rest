import { useContext } from "react"
import { GlobalContext } from "../contexts/GlobalContext"
export default function Panier() {

    const { produits, supprimerProduit } = useContext(GlobalContext)

    return (
        <div>
            <h2>Panier</h2>
            <ul>
                { 
              
                    produits.map((t, ind) =>
                        <li key={ind}>
                            {t.nom} {t.prix}€  {t.quantite}
                            <button onClick={() => supprimerProduit(ind)}>
                                supprimer
                            </button>
                        </li>
                    )
                }
            </ul>

        </div>
    )
}