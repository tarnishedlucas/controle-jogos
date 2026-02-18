import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Link } from "react-router-dom";

function TabelaJogos({ jogos, editarJogo, excluirJogo }) {
  return (
    <DataTable value={jogos}>
      <Column
        field="nome_jogo"
        header="Nome"
        body={(rowData) => (
          <Link to={`/jogo/${rowData.id}`}>{rowData.nome_jogo}</Link>
        )}
      />
      <Column field="finalizado" header="Finalizado" />
      <Column field="horas_jogadas" header="Horas Jogadas" />
      <Column
        header="Ações"
        body={(rowData) => (
          <>
            <Button
              label="Editar"
              icon="pi pi-pencil"
              className="botao-editar"
              onClick={() => editarJogo(rowData)}
            />
            <Button
              label="Excluir"
              icon="pi pi-trash"
              className="botao-excluir"
              onClick={() => {
                if (
                  window.confirm(
                    `Tem certeza que deseja excluir o jogo "${rowData.nome_jogo}"?`,
                  )
                ) {
                  excluirJogo(rowData.id);
                } else {
                  alert("Exclusão cancelada");
                }
              }}
            />
          </>
        )}
      />
    </DataTable>
  );
}

export default TabelaJogos;
