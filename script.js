document.addEventListener("DOMContentLoaded", () => {
  const valorAtual = document.getElementById("valor-atual");
  const maiorValor = document.getElementById("maior-valor");
  const menorValor = document.getElementById("menor-valor");
  const ultimaAtualizacao = document.getElementById("ultima-atualizacao");
  const botaoAtualizar = document.getElementById("atualizar");
  const seletorMoeda = document.getElementById("moeda");

  async function getCotacao() {
    const moedaSelecionada = seletorMoeda.value;

    try {
      valorAtual.textContent = "Carregando...";
      maiorValor.textContent = "Carregando...";
      menorValor.textContent = "Carregando...";
      ultimaAtualizacao.textContent = "";

      const response = await fetch(`https://economia.awesomeapi.com.br/json/last/${moedaSelecionada}`);
      const data = await response.json();

      // Pega o nome da moeda, ex: "USDBRL"
      const chave = Object.keys(data)[0];
      const cotacao = data[chave];

      valorAtual.textContent = `R$ ${parseFloat(cotacao.bid).toFixed(2)}`;
      maiorValor.textContent = `R$ ${parseFloat(cotacao.high).toFixed(2)}`;
      menorValor.textContent = `R$ ${parseFloat(cotacao.low).toFixed(2)}`;

      const agora = new Date();
      ultimaAtualizacao.textContent = `Atualizado às ${agora.toLocaleTimeString("pt-BR")}`;
    } catch (error) {
      console.error("Erro ao buscar cotação:", error);
      valorAtual.textContent = "Erro 😢";
      maiorValor.textContent = "--";
      menorValor.textContent = "--";
      ultimaAtualizacao.textContent = "";
    }
  }

  // Atualiza ao carregar
  getCotacao();

  // Atualiza ao clicar no botão
  botaoAtualizar.addEventListener("click", getCotacao);

  // Atualiza automaticamente quando trocar a moeda
  seletorMoeda.addEventListener("change", getCotacao);
});
