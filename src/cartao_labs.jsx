import { useState } from 'react';
import Perfil from './perfil';

function Cartaolabs(props) {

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
                    <p>{props.localizacao}</p>
                    <p>Equipamentos: {props.equipamentos}</p>
                </>
            )}
        </div>
    );

}

export default Cartaolabs;