import { useState, useEffect } from "react";

function Relogio() {

  //Criar um estado chamado 'hora' que sera inicializado com a função date
  
  const[hora, setHora] = useState(new Date());

  //useEffect executado sem dependencia isto é [array] vazio
  useEffect(()=>{
    //inicia o relogio
    const idIntervalo = setInterval( () =>{
      //a função a ser executada,
      console.log("Atualizando o relogio");
      setHora(new Date())},1000); 

      //Return dentro do useEffect - sera executado quando o componente for desmontado
      //Evita-se que o setInterval rode sem nescessidade em segundo plano

      return() => {
        clearInterval(idIntervalo);
        console.log("Relogio parado. Interval limpo");
      }
  },[]);

  return (
    <div>
      <h2>Relogio Digital</h2>
      {/*Mostra a hora no formato local ex: 22:34:56 */}
      <p>A hora atual é: {hora.toLocaleTimeString()}</p>
    </div>
  );

}

export default Relogio;