const portfolioData = [
  {
    nome: "SIGAME",
    resumo:
      "Sistema acadêmico voltado à gestão de merenda escolar, com controle de produtos, movimentações de entrada e saída e emissão de relatórios.",
    stack: ["HTML", "CSS", "JavaScript", "SQL", "UML"],
    url: "#",
    destaque: "Projeto integrador"
  },
  {
    nome: "Portfólio Profissional",
    resumo:
      "Página pessoal desenvolvida para apresentar minha trajetória acadêmica, minhas competências e meus principais projetos de forma objetiva e responsiva.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    url: "#",
    destaque: "MVP pessoal"
  },
  {
    nome: "Painel de Indicadores",
    resumo:
      "Projeto com foco em análise visual de informações para apoiar decisões por meio de gráficos, métricas e organização de dados.",
    stack: ["Power BI", "Excel", "SQL"],
    url: "#",
    destaque: "Análise de dados"
  }
];

const areaProjetos = document.querySelector("#lista-projetos");
const anoAtual = document.querySelector("#ano-atual");

function montarTecnologias(lista) {
  const grupo = document.createElement("div");
  grupo.className = "tags-tecnologia";

  lista.forEach((item) => {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = item;
    grupo.appendChild(tag);
  });

  return grupo;
}

function montarProjeto(item) {
  const bloco = document.createElement("article");
  bloco.className = "card-projeto";

  const etiqueta = document.createElement("small");
  etiqueta.className = "destaque-projeto";
  etiqueta.textContent = item.destaque;

  const titulo = document.createElement("h3");
  titulo.textContent = item.nome;

  const texto = document.createElement("p");
  texto.textContent = item.resumo;

  const tecnologias = montarTecnologias(item.stack);

  const botao = document.createElement("a");
  botao.href = item.url;
  botao.target = "_blank";
  botao.rel = "noopener noreferrer";
  botao.textContent = "Acessar projeto";

  bloco.appendChild(etiqueta);
  bloco.appendChild(titulo);
  bloco.appendChild(texto);
  bloco.appendChild(tecnologias);
  bloco.appendChild(botao);

  return bloco;
}

function carregarProjetos() {
  if (!areaProjetos) return;

  areaProjetos.innerHTML = "";

  portfolioData.forEach((projeto) => {
    areaProjetos.appendChild(montarProjeto(projeto));
  });
}

function atualizarAnoRodape() {
  if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  carregarProjetos();
  atualizarAnoRodape();
});
