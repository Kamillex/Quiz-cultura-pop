let canvas = document.getElementById("meuCanvas");
let context = canvas.getContext("2d");

let indiceAtual = 0;
let pontuacao = parseInt(localStorage.getItem("pontuacao")) || 0;
let botoes = [];

let imgFundo = new Image();
imgFundo.src = "../IMG/fundo.png";
imgFundo.onload = () => {
  mostrarPergunta();
};

// Função para quebrar texto em várias linhas
function quebrarTexto(ctx, texto, larguraMax) {
  let palavras = texto.split(" ");
  let linhas = [];
  let linhaAtual = "";

  palavras.forEach((palavra) => {
    let teste = linhaAtual + palavra + " ";
    if (ctx.measureText(teste).width > larguraMax && linhaAtual !== "") {
      linhas.push(linhaAtual.trim());
      linhaAtual = palavra + " ";
    } else {
      linhaAtual = teste;
    }
  });

  linhas.push(linhaAtual.trim());
  return linhas;
}

function mostrarPergunta() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  botoes = [];

  let p = perguntas[indiceAtual];

  // Título
  context.font = "55px IM FELL DW Pica";
  context.fillStyle = "#4A4A4A";
  context.textAlign = "center";
  context.fillText("Fase 3", canvas.width / 2, 190);

  // Texto da pergunta (com quebra de linha)
  context.font = "20px IM FELL DW Pica";
  let linhasPergunta = quebrarTexto(context, p.pergunta, canvas.width - 100);
  let alturaCaixa = 30 + linhasPergunta.length * 20;

  // Caixa da pergunta
  context.fillStyle = "#E3E3E3";
  context.beginPath();
  context.roundRect(30, 220, canvas.width - 60, alturaCaixa, 35);
  context.fill();

  // Escrever cada linha dentro da caixa
  context.fillStyle = "#4A4A4A";
  context.textAlign = "center";
  linhasPergunta.forEach((linha, i) => {
    context.fillText(linha, canvas.width / 2, 250 + i * 20);
  });

  // Botões
  let larguraBotao = 250;
  let alturaBotao = 40;
  let inicioY = 240 + alturaCaixa + 20;
  let espacamento = 70;

  p.opcoes.forEach((opcao, i) => {
    let xBotao = (canvas.width - larguraBotao) / 2 + 30;
    let yBotao = inicioY + i * espacamento;

    // Desenha botão arredondado
    context.fillStyle = "#E3E3E3";
    context.beginPath();
    context.roundRect(xBotao, yBotao, larguraBotao, alturaBotao, 20);
    context.fill();

    // Letra em círculo
    let raio = 18;
    let xCirculo = xBotao - 30;
    let yCirculo = yBotao + alturaBotao / 2;
    context.fillStyle = "#E3E3E3";
    context.beginPath();
    context.arc(xCirculo, yCirculo, raio, 0, Math.PI * 2);
    context.fill();

    // Texto da letra
    context.fillStyle = "#4A4A4A";
    context.font = "19px IM FELL DW Pica";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(String.fromCharCode(65 + i), xCirculo, yCirculo);

    // Texto da opção
    context.textAlign = "left";
    context.fillStyle = "#4A4A4A";
    context.font = "18px IM FELL DW Pica";
    context.fillText(opcao, xBotao + 15, yBotao + alturaBotao / 2);

    // Guardar posição clicável
    botoes.push({
      x: xBotao,
      y: yBotao,
      largura: larguraBotao,
      altura: alturaBotao,
      indice: i,
    });
  });
}

canvas.addEventListener("click", (e) => {
  let rect = canvas.getBoundingClientRect();
  let clickX = e.clientX - rect.left;
  let clickY = e.clientY - rect.top;

  botoes.forEach((botao) => {
    if (
      clickX >= botao.x &&
      clickX <= botao.x + botao.largura &&
      clickY >= botao.y &&
      clickY <= botao.y + botao.altura
    ) {
      verificarResposta(botao.indice);
    }
  });
});

function verificarResposta(indice) {
  let correta = perguntas[indiceAtual].correta;
  if (indice === correta) {
    pontuacao += 20;
  } else {
    pontuacao -= 15;
  }

  indiceAtual++;
  if (indiceAtual < perguntas.length) {
    mostrarPergunta();
  } else {
    mostrarResultado();
  }
}

function mostrarResultado() {
      context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#BFAFCF";
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = "#4A4A4A";
  context.font = "30px IM FELL DW Pica";
  context.textAlign = "center";
  context.fillText(
    `Pontuação total: ${pontuacao}`,
    canvas.width / 2,
    canvas.height / 2
  );
 // Salva pontuação no localStorage
  localStorage.setItem("pontuacao", pontuacao);
}

window.onload = mostrarPergunta;
