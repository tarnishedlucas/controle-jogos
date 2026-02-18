import { Button } from "primereact/button";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { buscarJogoPorId } from "../api";
import "./DetalhesJogos.css";

function DetalhesJogos() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [jogo, setJogo] = useState(null);

  useEffect(() => {
    buscarJogoPorId(id).then(setJogo).catch(console.error);
  }, [id]);

  if (!jogo) {
    return <p>Carregando...</p>;
  }

  return (
    <div className="detalhes-jogos">
      <Button
        label="Voltar"
        icon="pi pi-arrow-left"
        className="botao-voltar"
        onClick={() => navigate("/")}
      />

      <div className="detalhes-conteudo">
        <div className="imagem-container">
          <img src={jogo.img} alt={jogo.nome_jogo} className="imagem-jogo" />
        </div>

        <div className="descricao-container">
          <h2>{jogo.nome_jogo}</h2>

          <p>
            <strong>Status:</strong> {jogo.finalizado}
          </p>
          <p>
            <strong>Horas jogadas:</strong> {jogo.horas_jogadas}
          </p>

          <p className="descricao-texto">{jogo.descricao}</p>
        </div>
      </div>
    </div>
  );
}

export default DetalhesJogos;
