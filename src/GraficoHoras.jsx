import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js"

import { Bar } from "react-chartjs-2"

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
)

function GraficoHoras({ jogos }) {
  const data = {
    labels: jogos.map(jogo => jogo.nome_jogo),
    datasets: [
      {
        label: "Horas jogadas",
        data: jogos.map(jogo => jogo.horas_jogadas),
        backgroundColor: "#42A5F5"
      }
    ]
  }

  return <Bar data={data} />
}

export default GraficoHoras
