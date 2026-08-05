document.addEventListener('DOMContentLoaded', () => {
  const SENHA_CORRETA = "Fer539240"; // Altere a senha aqui se desejar

  const formLogin = document.getElementById('form-login');
  const telaLogin = document.getElementById('tela-login');
  const conteudoSite = document.getElementById('conteudo-site');
  const mensagemErro = document.getElementById('mensagem-erro');

  // Verifica se o usuário já fez login durante a sessão
  if (sessionStorage.getItem('logado') === 'true') {
    mostrarSite();
  }

  formLogin.addEventListener('submit', (e) => {
    e.preventDefault();
    const senhaInput = document.getElementById('senha').value;

    if (senhaInput === SENHA_CORRETA) {
      sessionStorage.setItem('logado', 'true');
      mostrarSite();
    } else {
      mensagemErro.style.display = 'block';
    }
  });

  function mostrarSite() {
    telaLogin.classList.add('escondido');
    conteudoSite.classList.remove('escondido');
  }
});
