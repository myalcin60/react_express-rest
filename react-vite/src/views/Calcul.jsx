import { useSearchParams, useParams } from "react-router-dom"
export default function Calcul() {

    const [searchParams, setSearchParams] = useSearchParams()
    let opr = '';
    let erreur = '';
    const { op } = useParams()
    switch (op) {
        case 'plus': opr = '+';
            break;
        case 'moins': opr = '-';
            break;
        case 'fois': opr = '*';
            break;
        case 'div': opr = '/';
            break;

        default:
          erreur="Opérateur non reconnu";
            
            break;
    }
    const val1 = searchParams.get('value1')
    const val2 = searchParams.get('value2')

    let resultat = eval(val1 + opr + val2)

    return (
        <div>
            <h2>Operation : {op} </h2>
            {erreur && <p>{erreur}</p>}
            {!erreur &&                                         
            <p>  {val1} {opr} {val2} = {resultat}</p>
            }
        </div>           
    )
}

// export default function Calcul() {
//     const { op } = useParams()
//     const [searchParams] = useSearchParams()
//     const value1 = Number(searchParams.get('value1'))
//     const value2 = Number(searchParams.get('value2'))
//     const operators = {
//         plus: '+',
//         moins: '-',
//         fois: '*',
//         div: '/',
//     }
//     let resultat = null
//     let erreur = null
//     if (isNaN(value1) || isNaN(value2)) {
//         erreur = "Les valeurs non numériques ne sont pas autorisées!"
//     } else if (operators[op] == '+') {
//         resultat = value1 + value2
//     } else if (operators[op] == '-') {
//         resultat = value1 - value2
//     } else if (operators[op] == '*') {
//         resultat = value1 * value2
//     } else if (operators[op] == '/') {
//         resultat = value1 / value2
//     } else {
//         erreur = 'Opérateur invalide!'
//     }
//     return (
//         <div>
//             <h2>Calcul</h2>
//             {erreur && <p>{erreur}</p>}
//             {resultat &&
//                 <p>{value1} {operators[op]} {value2} = {resultat}</p>
//             }
//         </div>
//     )
// }