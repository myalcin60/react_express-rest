import { createContext, useState } from "react";

export const GlobalContext = createContext()

const message = 'Hello, world!'

export const Provider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false || localStorage.getItem('username'))


    let [total, setTotal] = useState(0)

    function supprimerProduit(ind) {
        let data = produits
        data.splice(ind, 1)
        setProduits(
            [...data]
        )
        setTotal(total -data. quantite * data.prix)
    }

    const [produits, setProduits] = useState([])

    function ajouterPanier(nom, prix, quantite) {
        setProduits([
            ...produits,
            { nom: nom, prix: prix, quantite: quantite }
        ])
        setTotal(total + quantite * prix)
    }

    const [textes, setTextes] = useState([])
    function ajouterTexte(texte) {
        setTextes([...textes, texte])
    }

    return (
        <GlobalContext.Provider value={{ total, message, textes, ajouterTexte, produits, ajouterPanier, supprimerProduit, isAuthenticated, setIsAuthenticated }}>
            {children}
        </GlobalContext.Provider>
    )
}