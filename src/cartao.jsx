import { useState } from 'react';
import Perfil from './perfil';

function Cartao(props) {
    
    console.log("Dados recebidos no cartão:", props);

    const [mostrarInfo, setMostrarInfo] = useState(false);

    return (
        <div 
            className="cartao"
            onMouseEnter={() => setMostrarInfo(true)}
            onMouseLeave={() => setMostrarInfo(false)}
        >
            <Perfil foto={props.foto} nome={props.nome} />
            <h3>{props.nome}</h3>
          
            {mostrarInfo && (

           <>
            <p>Idade: {props.idade}</p>
            <p>Telefone: {props.telefone}</p>
            <p>Email: {props.email}</p>
           
           </> 
         )}
          
        </div>
    );
}

export default Cartao;