export default function Touche({ lettre,  onSendLettre} ){
    
    function touche(){
        onSendLettre(lettre)
     
    }

    return(
        <>
            <button onClick={touche}>
                {lettre}
            </button>
            
        </>
            
        
    )
}