import { useSearchParams } from "react-router-dom"

export default function Adresse() {
    const [searchParams, setSearchParams] = useSearchParams()
    console.log(searchParams);

    const cp = searchParams.get('cp')
    const ville = searchParams.get('ville')
    return (
        <div>
            <h2>Adresse</h2>
            <ul>
                <li>Code postal : {cp}</li>
                <li>Ville : {ville}</li>
            </ul>
            <button onClick={() => setSearchParams({ cp: '75000', ville: 'Paris' })}>
                Visitez Ville
            </button>
        </div>
    )
}