import { Link, useNavigate, useParams } from "react-router-dom"

export default function Tableau() {
    const numbers = [2, 3, 8, 1]
    const { id } = useParams()
    const navigate = useNavigate()
    const next = (Number(id) + 1) % numbers.length
    const previous = id - 1 < 0 ? numbers.length - 1 : id - 1
    return (
        <div>
            <h2>Tableau</h2>
            <div className="d-flex gap-3 align-items-center justify-content-center mt-4 text-bg-primary  p-3 rounded-3 ">             
                <p>{numbers}</p>
                <p>
                    <button onClick={() => navigate(`/tableau/${previous}`)}>Précédent</button>
                    <Link className="text-light" to={`/tableau/${previous}`}>Précédent</Link>&nbsp;

                    {numbers[id]}&nbsp;
                    <Link className="text-light" to={`/tableau/${next}`}>Suivant</Link>
                    <button onClick={() => navigate(`/tableau/${next}`)}>Suivant</button>
                </p>
            </div>
            

        </div>
    )
}





// import { useParams, useNavigate } from "react-router-dom"
// export default function Tableau() {

//     const numbers = [2, 3, 8, 1];

//     const { id } = useParams()

//     const number = numbers[id]
//     console.log(number);
//     const navigate = useNavigate()

//     function suivant() {     
//         if (id < numbers.length - 1) {
//             navigate(`/tableau/${parseInt(id) + 1}`)
//         }
//         else {
//             navigate(`/tableau/0`)
//         }
//     }

//     function precedent() {
//         if ( id > 0) {     
//             navigate(`/tableau/${parseInt(id) - 1}`)
//         }
//         else {
//             navigate(`/tableau/${numbers.length - 1}`)
//         }
//     }

//     return (
//         <>
//             <h2>Tableau</h2>
//             <div className="d-flex gap-3 align-items-center justify-content-center mt-4 text-bg-primary  p-3 rounded-3 ">
//                 {!number && <p>Nombre non trouvé</p>}
//                 <button onClick={precedent}>Précédent  </button>
//                 {number && <span className="fs-3">Nombre trouvé : {number}</span>}
//                 <button onClick={suivant}>   Suivant</button>
                
//             </div>
           

//         </>
//     )
// }

