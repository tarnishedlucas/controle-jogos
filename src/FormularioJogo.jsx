import { useState } from "react";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";

function FormularioJogo({ salvarJogo, jogoEditando }) {
  const [nome, setNome] = useState(jogoEditando ? jogoEditando.nome_jogo : "");
  const [finalizado, setFinalizado] = useState(
    jogoEditando ? jogoEditando.finalizado : "Não",
  );
  const [horas, setHoras] = useState(
    jogoEditando ? jogoEditando.horas_jogadas : 0,
  );
  const [descricao, setDescricao] = useState(
    jogoEditando ? jogoEditando.descricao : "",
  );
  const [img] = useState(jogoEditando ? jogoEditando.img : "");

  function enviarForm(evento) {
    evento.preventDefault();

    salvarJogo({
      nome_jogo: nome,
      finalizado: finalizado,
      horas_jogadas: Number(horas),
      descricao: descricao,
      img,
    });

    setNome("");
    setFinalizado("Não");
    setHoras(0);
  }

  return (
    <form onSubmit={enviarForm} style={{ marginBottom: 30 }}>
      <h3>Adicionar novo jogo</h3>

      <div style={{ marginBottom: 10 }}>
        <InputText
          placeholder="Nome do jogo"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
        />
      </div>

      <div style={{ marginBottom: 10 }}>
        <label style={{ marginRight: 10 }}>Finalizado?</label>
        <Dropdown
          value={finalizado}
          options={["Sim", "Não"]}
          onChange={(evento) => setFinalizado(evento.value)}
          placeholder="Finalizado?"
        />
      </div>

      <div style={{ marginBottom: 10 }}>
        <InputText
          type="number"
          placeholder="Horas jogadas"
          value={horas}
          onChange={(evento) => setHoras(evento.target.value)}
        />
      </div>

      <textarea
        placeholder="Descrição do jogo"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />
      <input type="file" value={img} />
      <Button
        label={jogoEditando ? "Editar jogo" : "Adicionar jogo"}
        className="botao-enviar"
        type="submit"
      />
    </form>
  );
}

export default FormularioJogo;
