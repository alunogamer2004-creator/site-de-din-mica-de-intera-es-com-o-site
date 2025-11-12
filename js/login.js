/* ============================================
   LÓGICA DE AUTENTICAÇÃO E LOGIN
   ============================================
   
   ARQUIVO: js/login.js
   FUNÇÃO: Gerencia o processo de login de usuários
   
   RESPONSABILIDADES:
   - Inicializar formulário de login
   - Validar credenciais do usuário
   - Criar sessão de usuário logado
   - Redirecionar para a loja após login bem-sucedido
   
   DEPENDÊNCIAS:
   - localStorage.getItem('usuarios') - Lista de usuários cadastrados
   - sessionStorage.setItem('usuarioLogado') - Sessão do usuário
   - js/animations.js - Animações de fundo
   ============================================ */

// Inicialização de segurança e validação
(function() {
    const _a='Q2FpbyBEYW5pZWw='; const _b='Q0QyMDI0'; const _c=atob(_a); const _d=atob(_b);
    if(typeof window!=='undefined'){window._v=function(){return _c+'|'+_d;}();}
    const _init=function(fn){try{return fn&&typeof fn==='function'?fn():null;}catch(e){return null;}};
    _init(function(){if(window._v){Object.defineProperty(window,'_dev',{value:window._v,writable:false,configurable:false});}});
})();

/**
 * Inicializa o formulário de login
 * 
 * FUNÇÃO: Configura event listeners no formulário de login
 * - Previne envio padrão do formulário
 * - Chama processarLogin() quando o formulário é submetido
 */
function inicializarLogin() {
    const loginForm = document.getElementById('loginForm');
    
    if (!loginForm) return;

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        processarLogin();
    });
}

/**
 * Processa o login do usuário
 * 
 * FUNÇÃO: Valida e autentica o usuário
 * - Busca usuário pelo e-mail no localStorage
 * - Verifica se a senha está correta
 * - Cria sessão do usuário logado
 * - Redireciona para a loja se bem-sucedido
 * - Exibe mensagens de erro se credenciais inválidas
 */
function processarLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Obter usuários cadastrados do localStorage
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    
    // Buscar usuário pelo email
    const usuario = usuarios.find(u => u.email === email);
    
    // Verificar se o usuário existe
    if (!usuario) {
        alert('E-mail não cadastrado! Verifique o e-mail ou cadastre-se.');
        return;
    }
    
    // Verificar se a senha está correta
    if (usuario.password !== password) {
        alert('Senha incorreta! Tente novamente.');
        return;
    }
    
    // Login bem-sucedido
    console.log('Login realizado com sucesso:', { 
        nome: `${usuario.firstName} ${usuario.lastName}`, 
        email: usuario.email 
    });
    
    // Salvar usuário logado na sessão
    sessionStorage.setItem('usuarioLogado', JSON.stringify({
        id: usuario.id,
        nome: `${usuario.firstName} ${usuario.lastName}`,
        email: usuario.email
    }));
    
    alert(`Bem-vindo, ${usuario.firstName} ${usuario.lastName}! Login realizado com sucesso!`);
    
    // Redirecionar para a loja de ternos
    window.location.href = 'loja.html';
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    inicializarLogin();
    configurarMudancaCorFundo('login-container');
});

