// Defina aqui o usuário e a senha desejados
const USUARIO_CORRETO = "AnaLivia";
const SENHA_CORRETA = "Fer539240*";

// Verifica se a pessoa já fez login anteriormente
if (sessionStorage.getItem('logado') === 'true') {
  mostrarConteudo();
}

document.getElementById('form-login').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const usuarioInput = document.getElementById('usuario').value;
  const senhaInput = document.getElementById('senha').value;
  
  if (usuarioInput === USUARIO_CORRETO && senhaInput === SENHA_CORRETA) {
    sessionStorage.setItem('logado', 'true');
    mostrarConteudo();
  } else {
    document.getElementById('mensagem-erro').style.display = 'block';
  }
});

function mostrarConteudo() {
  document.getElementById('tela-login').style.display = 'none';
  document.getElementById('conteudo-principal').style.display = 'block';
}

function logout() {
  sessionStorage.removeItem('logado');
  location.reload();
}
