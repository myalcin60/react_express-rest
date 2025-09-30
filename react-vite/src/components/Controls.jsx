export default function Controls({op, onSendOp }){

    function counter(){
        onSendOp(op)
    }

    return(
       <>
            <button onClick={counter}>{op}</button>
       </>
       
            
          
     
    )
}