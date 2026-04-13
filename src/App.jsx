import { useState} from 'react';
import './App.css';
import Topo from './Topo.jsx';
import Rodape from './Rodape.jsx';
import Cartao from './cartao.jsx';
import Cartaoprofs from './cartao_profs.jsx';
import Cartaolabs from './cartao_labs.jsx';
import dados_pessoas from './dados_pessoas.js';
import dados_profs from './dados_professores.js';
import dados_labs from './dados_labs.js';

function App() {
 
  const [secao, setSecao] = useState("alunos");

  return (
   
    <>
        <Topo/>

        <div className="menu">
          <button onClick={() => setSecao("alunos")}>Alunos</button>
          <button onClick={() => setSecao("profs")}>Professores</button>
          <button onClick={() => setSecao("labs")}>Laboratórios</button>
        </div>

     <div className='container'>
        {secao === "alunos" && 
          dados_pessoas.map((pessoa) => (
            <Cartao 
              foto={pessoa.foto}
              nome={pessoa.nome}
              idade={pessoa.idade}
              email={pessoa.email}
              telefone={pessoa.telefone}
            />
         ))
        }

        {secao === "profs" && 
          dados_profs.map((professor) => (
            <Cartaoprofs
              foto={professor.foto}
              nome={professor.nome}
              area={professor.area}
              email={professor.email}
              telefone={professor.telefone}
            />
          ))
        }
          
        {secao === "labs" &&
          dados_labs.map((lab) => (
            <Cartaolabs
              foto={lab.foto}
              nome={lab.nome}
              localizacao={lab.localizacao}
              equipamentos={lab.qtdEquipamentos}
            />
          ))
        }  

        </div>

       <Rodape/>

     </>
  );
}

export default App;