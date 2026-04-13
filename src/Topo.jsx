import Foto from './imagens/senai-logo.png';

function Topo() {
    return (
        <header>
            <div className="topo">
              <img src={Foto} />  
            </div>
        </header>
    );
}

export default Topo;