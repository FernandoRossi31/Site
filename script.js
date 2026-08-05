document.addEventListener('DOMContentLoaded', () => {
  const SENHA_CORRETA = "1234"; // Altere a senha aqui se desejar

  const formLogin = document.getElementById('form-login');
  const telaLogin = document.getElementById('tela-login');
  const conteudoSite = document.getElementById('conteudo-site');
  const mensagemErro = document.getElementById('mensagem-erro');

  // Lógica de envio da senha (sem salvar a sessão)
  formLogin.addEventListener('submit', (e) => {
    e.preventDefault();
    const senhaInput = document.getElementById('senha').value;

    if (senhaInput === SENHA_CORRETA) {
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
