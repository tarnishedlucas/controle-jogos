export async function buscarJogos() {
  const res = await fetch("http://localhost:3001/jogos");
  return res.json();
}

export async function adicionarJogos(jogo) {
  const res = await fetch("http://localhost:3001/jogos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(jogo),
  });
  if (!res.ok) {
    throw new Error("Erro ao adicionar jogo");
  }
  return res.json();
}
export async function atualizarJogos(id, jogo) {
  const res = await fetch(`http://localhost:3001/jogos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(jogo),
  });

  if (!res.ok) {
    throw new Error("Erro ao editar jogo");
  }
  return res.json();
}
export async function excluirJogos(id) {
  const res = await fetch(`http://localhost:3001/jogos/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    throw new Error("Erro ao excluir jogo");
  }
  return res.json();
}
export async function buscarJogoPorId(id) {
  const res = await fetch(`http://localhost:3001/jogos/${id}`);

  if (!res.ok) {
    throw new Error("Erro ao buscar jogo");
  }

  return res.json();
}
