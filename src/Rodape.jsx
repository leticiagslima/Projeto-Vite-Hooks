import Foto from './imagens/senai-logo.png';

function Rodape() {
    return (
        <footer>
            <div className="rodape">
            <img src={Foto}/>
             <h4>Senai® - Todos os direitos reservados</h4>
            </div>
        </footer>
    );
}

export default Rodape;