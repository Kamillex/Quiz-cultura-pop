// Seleciona o canvas e o contexto
let canvas = document.getElementById("meuCanvas");
let ctx = canvas.getContext("2d");

// Coordenadas do botão
let botao = {
  x: 70,
  y: 550,
  largura: 260,
  altura: 70,
};

function desenharTela() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(imgFundo, 0, 0, canvas.width, canvas.height);

  // Botão
  ctx.fillStyle = "#EDEDED";
  ctx.beginPath();
  ctx.roundRect(botao.x, botao.y, botao.largura, botao.altura, 35);
  ctx.fill();

  // Texto do botão
  ctx.fillStyle = "#4A4A4A";
  ctx.font = "bold 30px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(
    "JOGAR",
    botao.x + botao.largura / 2,
    botao.y + botao.altura / 2
  );
}

// Detecta clique no botão
canvas.addEventListener("click", (e) => {
  let rect = canvas.getBoundingClientRect();
  let mouseX = e.clientX - rect.left;
  let mouseY = e.clientY - rect.top;

  if (
    mouseX >= botao.x &&
    mouseX <= botao.x + botao.largura &&
    mouseY >= botao.y &&
    mouseY <= botao.y + botao.altura
  ) {
    window.location.href = "fase1.html"; // página do quiz
  }
});
