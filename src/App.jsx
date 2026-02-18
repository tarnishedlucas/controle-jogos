import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import DetalhesJogos from "./pagina_jogos/DetalhesJogo.jsx";
import {
  buscarJogos,
  adicionarJogos,
  atualizarJogos,
  excluirJogos,
} from "./api";
import TabelaJogos from "./TabelaJogos";
import GraficoHoras from "./graficoHoras";
import FormularioJogo from "./FormularioJogo.jsx";
import "./App.css";

function App() {
  const [jogos, setJogos] = useState([]);
  const [jogoEditando, setJogoEditando] = useState(null);

  function carregarJogos() {
    buscarJogos().then(setJogos);
  }

  function editarJogo(jogo) {
    setJogoEditando(jogo);
  }
  async function deletarJogo(id) {
    await excluirJogos(id);
    carregarJogos();
  }

  useEffect(() => {
    carregarJogos();
  }, []);

  async function mudarJogo(jogo) {
    if (jogoEditando) {
      await atualizarJogos(jogoEditando.id, jogo);
      setJogoEditando(null);
    } else {
      await adicionarJogos(jogo);
    }

    carregarJogos();
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="app-container">
            <h2>Controle de Jogos</h2>

            <div className="top-section">
              <div className="formulario">
                <FormularioJogo
                  key={jogoEditando?.id ?? "novo"}
                  salvarJogo={mudarJogo}
                  jogoEditando={jogoEditando}
                />
              </div>

              <div className="tabela-container">
                <TabelaJogos
                  jogos={jogos}
                  editarJogo={editarJogo}
                  excluirJogo={deletarJogo}
                />
              </div>
            </div>

            <div className="grafico-container">
              <h3>Horas jogadas</h3>
              <GraficoHoras jogos={jogos} />
            </div>
          </div>
        }
      />
      <Route path="/jogo/:id" element={<DetalhesJogos />} />
    </Routes>
  );
}

export default App;
