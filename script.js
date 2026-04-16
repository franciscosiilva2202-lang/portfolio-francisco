// Array de objetos com seus projetos reais e fictícios para compor o portfólio
const meusProjetos = [
  {
    nome: "App Alerta Rápido",
    descricao: "Projeto focado no combate a queimadas, permitindo denúncias geolocalizadas e cadastro de focos de incêndio. Desenvolvido como protótipo funcional.",
    link: "#" 
  },
  {
    nome: "Dashboard Ambiental",
    descricao: "Interface desenvolvida para visualização de dados e estatísticas sobre preservação da fauna e flora.",
    link: "#"
  },
  {
    nome: "Sistema de Cadastro Sustentável",
    descricao: "Projeto focado em validar dados e armazenar informações de usuários interessados em causas ambientais.",
    link: "#"
  }
];


// Seleciona o container no HTML onde os cards serão inseridos
const container = document.getElementById('lista-projetos');

// Função que percorre o array e cria os elementos na tela
meusProjetos.forEach(projeto => {
  // Cria uma nova div para o card do projeto
  const card = document.createElement('div');
  card.className = 'card-projeto';
  
  // Insere o conteúdo dentro da div criada
  card.innerHTML = `
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
    <a href="${projeto.link}" target="_blank">Saiba mais</a>
  `;
  
  // Coloca o card dentro do container principal
  container.appendChild(card);
});