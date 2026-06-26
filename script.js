const tela = document.getElementById("tela");
const dadosQuiz = document.getElementById("dados-quiz");

const telas = {
  inicio: {
    imagem: "Images/QUIZ.jpg",
    botoes: [
      {
        destino: "pergunta1",
        top: "3%",
        right: "2%",
        width: "12%",
        height: "12%",
        reiniciar: true
      }
    ]
  },

  pergunta1: {
    imagem: "Images/2.jpg",
    botoes: [
      {
        nome: "Edilson",
        destino: "resultado1Edilson",
        correta: false,
        top: "21.2%",
        left: "49.8%",
        width: "35%",
        height: "8.5%"
      },
      {
        nome: "Marcelinho",
        destino: "resultado1Marcelinho",
        correta: true,
        top: "41.5%",
        left: "49.8%",
        width: "35%",
        height: "8.5%"
      },
      {
        nome: "Sócrates",
        destino: "resultado1Socrates",
        correta: false,
        top: "61.8%",
        left: "49.8%",
        width: "35%",
        height: "8.5%"
      }
    ]
  },

  resultado1Marcelinho: {
    imagem: "Images/3.jpg",
    botoes: [
      {
        destino: "pergunta2",
        left: "42%",
        bottom: "7%",
        width: "18%",
        height: "12%"
      }
    ]
  },

  resultado1Socrates: {
    imagem: "Images/4.jpg",
    botoes: [
      {
        destino: "pergunta2",
        left: "42%",
        bottom: "7%",
        width: "18%",
        height: "12%"
      }
    ]
  },

  resultado1Edilson: {
    imagem: "Images/5.jpg",
    botoes: [
      {
        destino: "pergunta2",
        left: "42%",
        bottom: "7%",
        width: "18%",
        height: "12%"
      }
    ]
  },

  pergunta2: {
    imagem: "Images/6.jpg",
    botoes: [
      {
        nome: "Mosqueteiro",
        destino: "resultado2Mosqueteiro",
        correta: true,
        top: "22.8%",
        left: "52.5%",
        width: "39%",
        height: "8%"
      },
      {
        nome: "Gavião",
        destino: "resultado2Gaviao",
        correta: false,
        top: "42.2%",
        left: "53.4%",
        width: "38%",
        height: "8.5%"
      },
      {
        nome: "Irmãos Metralha",
        destino: "resultado2Irmaos",
        correta: false,
        top: "64.2%",
        left: "49.5%",
        width: "42.5%",
        height: "8.5%"
      }
    ]
  },

  resultado2Mosqueteiro: {
    imagem: "Images/7.jpg",
    botoes: [
      {
        destino: "pergunta3",
        left: "39%",
        bottom: "7%",
        width: "24%",
        height: "12%"
      }
    ]
  },

  resultado2Irmaos: {
    imagem: "Images/8.jpg",
    botoes: [
      {
        destino: "pergunta3",
        left: "39%",
        bottom: "7%",
        width: "24%",
        height: "12%"
      }
    ]
  },

  resultado2Gaviao: {
    imagem: "Images/9.jpg",
    botoes: [
      {
        destino: "pergunta3",
        left: "39%",
        bottom: "7%",
        width: "24%",
        height: "12%"
      }
    ]
  },

  pergunta3: {
    imagem: "Images/10.jpg",
    botoes: [
      {
        nome: "2009",
        destino: "resultado3Ano2009",
        correta: false,
        top: "28.3%",
        left: "60%",
        width: "33%",
        height: "7%"
      },
      {
        nome: "1910",
        destino: "resultado3Ano1910",
        correta: false,
        top: "44.5%",
        left: "60%",
        width: "33%",
        height: "7%"
      },
      {
        nome: "2012",
        destino: "resultado3Ano2012",
        correta: true,
        top: "62%",
        left: "60%",
        width: "33%",
        height: "7%"
      }
    ]
  },

  resultado3Ano2012: {
    imagem: "Images/11.jpg",
    botoes: [
      {
        destino: "final",
        left: "33%",
        bottom: "6%",
        width: "31%",
        height: "13%"
      }
    ]
  },

  resultado3Ano2009: {
    imagem: "Images/12.jpg",
    botoes: [
      {
        destino: "final",
        left: "33%",
        bottom: "6%",
        width: "31%",
        height: "13%"
      }
    ]
  },

  resultado3Ano1910: {
    imagem: "Images/13.jpg",
    botoes: [
      {
        destino: "final",
        left: "33%",
        bottom: "6%",
        width: "31%",
        height: "13%"
      }
    ]
  },

  final: {
    imagem: "Images/14.jpg",
    mostrarResultado: true,
    botoes: [
      {
        destino: "inicio",
        left: "0",
        top: "0",
        width: "100%",
        height: "100%",
        reiniciar: true
      }
    ]
  }
};

function reiniciarPontuacao() {
  dadosQuiz.dataset.acertos = "0";
  dadosQuiz.dataset.erros = "0";
}

function registrarResposta(correta) {
  let acertos = Number(dadosQuiz.dataset.acertos);
  let erros = Number(dadosQuiz.dataset.erros);

  if (correta) {
    acertos++;
  } else {
    erros++;
  }

  dadosQuiz.dataset.acertos = acertos;
  dadosQuiz.dataset.erros = erros;
}

function carregarTela(nomeDaTela) {
  const areaAtual = tela.querySelector(".area-jogo");

  if (areaAtual) {
    areaAtual.classList.add("saindo");

    setTimeout(function () {
      montarTela(nomeDaTela);
    }, 350);
  } else {
    montarTela(nomeDaTela);
  }
}

function montarTela(nomeDaTela) {
  const dados = telas[nomeDaTela];

  tela.innerHTML = "";

  const areaJogo = document.createElement("section");
  areaJogo.classList.add("area-jogo", "entrando");
  areaJogo.style.backgroundImage = `url("${dados.imagem}")`;

  if (dados.mostrarResultado) {
    const resultado = document.createElement("div");
    resultado.classList.add("resultado-final");

    const acertos = dadosQuiz.dataset.acertos;
    resultado.textContent = `${acertos}/3`;

    areaJogo.appendChild(resultado);
  }

  dados.botoes.forEach(function (botao) {
    const elemento = document.createElement("button");

    elemento.classList.add("botao-invisivel");

    elemento.style.top = botao.top || "auto";
    elemento.style.right = botao.right || "auto";
    elemento.style.bottom = botao.bottom || "auto";
    elemento.style.left = botao.left || "auto";
    elemento.style.width = botao.width;
    elemento.style.height = botao.height;

    elemento.setAttribute("aria-label", botao.nome || "Avançar");

    elemento.addEventListener("click", function () {
      if (botao.reiniciar) {
        reiniciarPontuacao();
      }

      if (typeof botao.correta === "boolean") {
        registrarResposta(botao.correta);
      }

      carregarTela(botao.destino);
    });

    areaJogo.appendChild(elemento);
  });

  tela.appendChild(areaJogo);

  setTimeout(function () {
    areaJogo.classList.remove("entrando");
  }, 30);
}

carregarTela("inicio");