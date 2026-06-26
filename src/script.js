document.addEventListener("DOMContentLoaded", () => {
  const cursos = [
    {
      nome: "Manicure",
      imagem: "img/manicure.jpeg",
      aulas: [{ dia: "segunda", horario: "09h às 12h" }]
    },
    {
      nome: "Alongamento de Unha",
      imagem: "img/alongamento de unha.jpg",
      aulas: [
        { dia: "segunda", horario: "09h às 12h" },
        { dia: "quarta", horario: "09h às 12h" }
      ]
    },
    {
      nome: "Design de Sombrancelha",
      imagem: "img/design de sombrancelha.jpeg",
      aulas: [{ dia: "segunda", horario: "14h às 17h" }]
    },
    {
      nome: "Barbeiro",
      imagem: "img/barbearia.jpeg",
      aulas: [{ dia: "segunda", horario: "19h às 21h" }]
    },
    {
      nome: "Violão",
      imagem: "img/violão.jpeg",
      aulas: [{ dia: "segunda", horario: "19h às 21h" }]
    },
    {
      nome: "Cabelereira",
      imagem: "img/cabelereira.jpg",
      aulas: [{ dia: "terca", horario: "09h às 12h" }]
    },
    {
      nome: "Podologia",
      imagem: "img/podologia.jpeg",
      aulas: [
        { dia: "terca", horario: "09h às 12h" },
        { dia: "terca", horario: "14h às 17h" }
      ]
    },
    {
      nome: "Trancista",
      imagem: "img/trancista.jpg",
      aulas: [{ dia: "terca", horario: "14h às 17h" }]
    },
    {
      nome: "Postiça Realista",
      imagem: "img/postiça realista.jpg",
      aulas: [{ dia: "terca", horario: "09h às 12h" }]
    },
    {
      nome: "Extensão de Cílios",
      imagem: "img/extensão de cilios.jpeg",
      aulas: [
        { dia: "quarta", horario: "14h às 17h" },
        { dia: "sabado", horario: "09h às 12h" }
      ]
    },
    {
      nome: "Depilação",
      imagem: "img/depilação.jpeg",
      aulas: [{ dia: "quinta", horario: "13h às 15h" }]
    },
    {
      nome: "Artesanato",
      imagem: "img/artesanato.jpeg",
      aulas: [{ dia: "quinta", horario: "14h às 17h" }]
    },
    {
      nome: "Espanhol",
      imagem: "img/spanhol.jpeg",
      aulas: [{ dia: "sexta", horario: "14h às 17h" }]
    },
    {
      nome: "Maquiagem",
      imagem: "img/maquiagem.jpeg",
      aulas: [{ dia: "sexta", horario: "14h às 17h" }]
    },
    {
      nome: "Inglês",
      imagem: "img/ingles.jpg",
      aulas: [{ dia: "sabado", horario: "09h às 12h" }]
    },
    {
      nome: "Cuidador de Idosos",
      imagem: "img/cuidador de idoso.jpg",
      aulas: [{ dia: "sabado", horario: "09h às 12h" }]
    }
  ];

  const carrossel = document.getElementById("carrossel");
  const selectDia = document.getElementById("diaSelect");
  const esquerda = document.querySelector(".esquerda");
  const direita = document.querySelector(".direita");

  const linkInscricao =
    "https://docs.google.com/forms/d/e/1FAIpQLSdxRHRSpxAVI-nrz-s5z5wFZK_epk5n8B3T7JdZoVKl8fhF3A/viewform?usp=sharing";

  // -------------------------------------------------------
  //  🔥 RENDERIZAÇÃO CORRIGIDA DOS CURSOS
  // -------------------------------------------------------
  function renderCursos(filtro) {
    carrossel.innerHTML = "";

    const filtrados =
      filtro === "todos"
        ? cursos
        : cursos.filter(curso =>
            curso.aulas.some(
              aula => aula.dia.toLowerCase() === filtro.toLowerCase()
            )
          );

    const cardsReais = [];

    filtrados.forEach(curso => {
      const horariosHTML = curso.aulas
        .map(
          aula =>
            `<p>${aula.dia.charAt(0).toUpperCase() + aula.dia.slice(1)} - ${
              aula.horario
            }</p>`
        )
        .join("");

      const card = document.createElement("div");
      card.classList.add("curso-card");
      card.dataset.link = linkInscricao;

      card.innerHTML = `
        <img src="${curso.imagem}" alt="${curso.nome}">
        <div class="curso-info">
          <h3>${curso.nome}</h3>
          ${horariosHTML}
          <button class="btn">Inscreva-se</button>
        </div>
      `;

      cardsReais.push(card);
      carrossel.appendChild(card);
    });

   
  }

  // -------------------------------------------------------
  //  EVENTOS
  // -------------------------------------------------------

  // Inscrição (delegação de evento)
  carrossel.addEventListener("click", e => {
    const botao = e.target.closest(".btn");
    if (!botao) return;
    const card = botao.closest(".curso-card");
    if (card && card.dataset.link) {
      window.open(card.dataset.link, "_blank");
    }
  });

  // Filtro por dia
  if (selectDia) {
    selectDia.addEventListener("change", e => renderCursos(e.target.value));
  }

  renderCursos("todos");

  // Controle do carrossel
  if (esquerda) {
    esquerda.addEventListener("click", () => {
      carrossel.scrollBy({ left: -320, behavior: "smooth" });
      if (carrossel.scrollLeft <= 0) {
        carrossel.scrollLeft = carrossel.scrollWidth / 2;
      }
    });
  }

  if (direita) {
    direita.addEventListener("click", () => {
      carrossel.scrollBy({ left: 320, behavior: "smooth" });
      if (carrossel.scrollLeft >= carrossel.scrollWidth / 2) {
        carrossel.scrollLeft = 0;
      }
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const navbar = document.querySelector(".navbar");

  if (!hamburger || !navbar) {
    console.error("Hamburger ou navbar não encontrados");
    return;
  }

  hamburger.addEventListener("click", function () {
    navbar.classList.toggle("mobile");
    hamburger.classList.toggle("active");
    console.log("Menu clicado");
  });
});