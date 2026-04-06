import { database } from "./firebaseConfig.js";
import { ref, push, onValue } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-database.js";

let intervalo = null;

// 🔥 Gera temperatura aleatória
async function gerarTemperatura() {
  const min = 25;
  const max = 45;
  const temp = parseFloat((Math.random() * (max - min) + min).toFixed(1));

  try {
    await push(ref(database, "temperaturas"), {
      valor: temp,
      data: Date.now()
    });

    console.log("Enviado:", temp);
  } catch (e) {
    console.error("Erro ao enviar:", e);
  }
}

// ▶️ Iniciar envio
export function iniciarEnvio() {
  if (intervalo) {
    console.log("Já está rodando");
    return;
  }

  gerarTemperatura();
  intervalo = setInterval(gerarTemperatura, 2000);
  console.log("Envio iniciado");
}

// ⏹️ Parar envio
export function pararEnvio() {
  if (!intervalo) {
    console.log("Já está parado");
    return;
  }

  clearInterval(intervalo);
  intervalo = null;
  console.log("Envio parado");
}

// 🚀 Espera o HTML carregar (IMPORTANTE)
window.onload = () => {
  const ctx = document.getElementById("grafico").getContext("2d");

  const chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: [],
      datasets: [{
        label: "Temperatura (°C)",
        data: [],
        borderColor: "#38bdf8",
        backgroundColor: "rgba(56,189,248,0.2)",
        fill: true,
        tension: 0.4
      }]
    }
  });

  const tempAtual = document.getElementById("tempAtual");
  const tempMedia = document.getElementById("tempMedia");
  const tempMax = document.getElementById("tempMax");
  const tempMin = document.getElementById("tempMin");

  const temperaturaRef = ref(database, "temperaturas");

  onValue(temperaturaRef, (snapshot) => {
    const dados = [];

    snapshot.forEach(child => {
      dados.push(child.val());
    });

    const ultimos20 = dados.slice(-20);
    const valores = ultimos20.map(d => d.valor);

    // Atualiza gráfico
    chart.data.labels = ultimos20.map(d =>
      new Date(d.data).toLocaleTimeString()
    );

    chart.data.datasets[0].data = valores;
    chart.update();

    // Atualiza cards
    if (valores.length > 0) {
      const atual = valores[valores.length - 1];
      const media = valores.reduce((a, b) => a + b, 0) / valores.length;
      const max = Math.max(...valores);
      const min = Math.min(...valores);

      tempAtual.textContent = `${atual} °C`;
      tempMedia.textContent = `${media.toFixed(1)} °C`;
      tempMax.textContent = `${max} °C`;
      tempMin.textContent = `${min} °C`;
    }
  });
};
