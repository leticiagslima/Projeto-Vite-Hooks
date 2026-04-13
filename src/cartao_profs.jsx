import { useState } from 'react';
import Perfil from './perfil';

function Cartaoprofs(props) {

    const [mostrarInfo, setMostrarInfo] = useState(false);

    return (
        <div 
            className="cartao"
            onMouseEnter={() => setMostrarInfo(true)}
            onMouseLeave={() => setMostrarInfo(false)}
        >
            <Perfil foto={props.foto} nome={props.nome} />
            <h3>{props.nome}</h3>
            <p>{props.area}</p>
            {mostrarInfo && (
              <>
                <p>{props.telefone}</p>
                <p>{props.email}</p>
              </>
            )}
        </div>
    );

}

export default Cartaoprofs;