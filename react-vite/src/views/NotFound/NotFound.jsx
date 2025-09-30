
import { Helmet } from 'react-helmet'
import './NotFound.css'
import { useLocation } from 'react-router-dom'
export default function NotFound() {
    const location = useLocation()
    return (
        
        <div className="erreur my-5 p-5 text-center bg-dark text-white rounded-3">
            <Helmet>
                <title>404 Not Found</title>
            </Helmet>
            
            <h2>Page d'erreur</h2>
            <p>La page demandée '{location.pathname}' n'existe pas</p>
            <h1>404</h1>
        </div>
    )
}