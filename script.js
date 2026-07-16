function iniciarContador() {
  const destino = new Date().getTime() + (2 * 60 * 60 * 1000); // 2 horas

  const intervalo = setInterval(function () {
    const agora = new Date().getTime();
    const distancia = destino - agora;

    const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

    document.getElementById("contador").innerHTML =
      horas + "h " + minutos + "m " + segundos + "s ";

    if (distancia < 0) {
      clearInterval(intervalo);
      document.getElementById("contador").innerHTML = "ENCERRADO";
    }
  }, 1000);
}

iniciarContador();

/*notificaçao de compra*/

const produtos = [
  {
    nome: "iPhone 15",
    imagem: "img/iphone15.webp"
  },
  {
    nome: "Caixa de Som Bluetooth com Alto-Falante",
    imagem: "img/samsung galaxyA15.webp"
  },
  {
    nome: "Xiaomi Redmi 15",
    imagem: "./imgaudio/audio8.webp"
  },
  {
    nome: "Basike Fones ouvido bluetooth sem fio Alto-falante",
    imagem: "./imgaudio/audio4.webp"
  },
  {
    nome: "Caixa De Som JBL Boombox 4 Azul",
    imagem: "./imgaudio/audio2.webp"
  },
   {
    nome: "Smart TV HD 32 DLED Wi-fi",
    imagem: "./imgeletroportateis/eletro9.webp"
  },
]

const nomes = ["Carlos - SP", "Ana - RJ", "Lucas - MG", "Mariana - SP", "Juliana - SP"];

function tempoAleatorio() {
  const minutos = Math.floor(Math.random() * 7) + 1;
  return `há ${minutos} minuto(s)`;
}

function mostrarNotificacao() {
  const notification = document.getElementById("notification");
  const img = document.getElementById("notif-img");
  const text = document.getElementById("notif-text");
  const time = document.getElementById("notif-time");

  const produto = produtos[Math.floor(Math.random() * produtos.length)];
  const nome = nomes[Math.floor(Math.random() * nomes.length)];

  img.src = produto.imagem;
  text.innerHTML = `🛒 <strong>${nome}</strong> comprou <strong>${produto.nome}</strong>`;
  time.innerText = tempoAleatorio();

  notification.classList.add("show");

  setTimeout(() => {
    notification.classList.remove("show");
  }, 5000);
}

setInterval(mostrarNotificacao, 20000);