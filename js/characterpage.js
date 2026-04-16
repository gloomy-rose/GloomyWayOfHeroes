const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const sheet = document.getElementById("character-sheet");
const notFound = document.getElementById("not-found");
const template = document.getElementById("character-template");

const character = characters.find(item => item.id === id);

function formatText(text) {
  return text ? text.replace(/\n/g, "<br><br>") : "Sem descrição detalhada.";
}

function renderFacts(container, character) {
  const facts = [
    ["Idade", character.idade],
    ["Data de nascimento", character.nascimento],
    ["MBTI", character.mbti || "-"],
    ["Forma de Amar", character.formadeamar || "-"],
    ["Sexualidade", character.sexualidade],
    ["Relacionamento", character.relacionamento],
    ["Filiação", character.parenteDivino]
  ];

  container.innerHTML = facts
    .map(([label, value]) => `
      <div class="fact">
        <span>${label}</span>
        <span>${value}</span>
      </div>
    `)
    .join("");
}

function renderRelations(container, relacoes = []) {
  if (!relacoes.length) {
    container.innerHTML = `<p class="relation-text">Nenhuma relação cadastrada.</p>`;
    return;
  }

  container.innerHTML = relacoes
    .map(relacao => `
      <a class="relation-card" href="${relacao.link || "#"}">
        <div class="relation-avatar">
          <img src="${relacao.imagem}" alt="${relacao.nome}" />
        </div>
        <div>
          <div class="relation-name">${relacao.nome}</div>
          <div class="relation-type">${relacao.tipo}</div>
          <p class="relation-text">${relacao.resumo}</p>
        </div>
      </a>
    `)
    .join("");
}

function renderTimeline(container, eventos = []) {
  if (!eventos.length) {
    container.innerHTML = `<p class="event-text">Nenhum evento registrado.</p>`;
    return;
  }

  container.innerHTML = eventos
    .map((evento) => `
      <article class="event-card">
        <button class="event-toggle" type="button">
          <div>
            <div class="event-date">${evento.data}</div>
            <h3 class="event-title">${evento.titulo}</h3>
            <p class="event-summary">${evento.resumoCurto || ""}</p>
          </div>
          <span class="event-icon">+</span>
        </button>

        <div class="event-content">
          <p>${formatText(evento.descricao)}</p>
        </div>
      </article>
    `)
    .join("");
}

function applyCharacterTheme(character) {
  const root = document.documentElement;
  const tema = character.tema;

  if (!tema) return;

  root.style.setProperty("--accent", tema.accent);
  root.style.setProperty("--emphasis", tema.emphasis);
  root.style.setProperty("--bg-glow", tema.glow);
  root.style.setProperty("--accent-soft", tema.accentSoft);
  root.style.setProperty("--border-accent", tema.borderAccent);
  root.style.setProperty("--border-accent-strong", tema.borderAccentStrong);
  root.style.setProperty("--border-accent-line", tema.borderAccentLine);
  root.style.setProperty("--event-border", tema.eventBorder);
  root.style.setProperty("--event-card-border", tema.eventCardBorder);
  root.style.setProperty("--event-content-border", tema.eventContentBorder);

  root.style.setProperty("--relation-hover-border", tema.relationHoverBorder);
  root.style.setProperty("--relation-avatar-border", tema.relationAvatarBorder);
  root.style.setProperty("--relation-type-bg", tema.relationTypeBg);
  root.style.setProperty("--relation-type-text", tema.relationTypeText);
}

function setupToggles(container) {
  const toggles = container.querySelectorAll(".event-toggle");

  toggles.forEach(toggle => {
    toggle.addEventListener("click", () => {
      const card = toggle.closest(".event-card");
      const icon = toggle.querySelector(".event-icon");

      card.classList.toggle("active");
      icon.textContent = card.classList.contains("active") ? "−" : "+";
    });
  });
}

if (!character) {
  sheet.style.display = "none";
  notFound.style.display = "block";
} else {
  document.title = `${character.nome} | Ficha de Personagem`;

  const clone = template.content.cloneNode(true);

  clone.querySelector(".name").textContent = character.nome;
  clone.querySelector(".subtitle").textContent = character.resumo;

  const image = clone.querySelector(".image");
  image.src = character.imagem;
  image.alt = character.nome;

  clone.querySelector(".bio").innerHTML = formatText(character.bio);
  clone.querySelector(".personalidade-text").textContent = character.personalidade;


  const curiosidadesList = clone.querySelector(".curiosidades-list");
  curiosidadesList.innerHTML = (character.curiosidades || [])
    .map(item => `<li>${item}</li>`)
    .join("");

  renderFacts(clone.querySelector(".facts"), character);
  renderRelations(clone.querySelector(".relations-grid"), character.relacoes);
  renderTimeline(clone.querySelector(".timeline-list"), character.eventos);

  sheet.appendChild(clone);
  applyCharacterTheme(character);
  setupToggles(sheet);
}