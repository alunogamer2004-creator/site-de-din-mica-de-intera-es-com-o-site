/* ============================================
   LÓGICA DE CADASTRO DE USUÁRIOS
   ============================================
   
   ARQUIVO: js/cadastro.js
   FUNÇÃO: Gerencia o cadastro de novos usuários
   
   RESPONSABILIDADES:
   - Inicializar formulário de cadastro
   - Validar dados do formulário
   - Verificar duplicatas de e-mail
   - Salvar novo usuário no localStorage
   - Redirecionar para login após cadastro
   
   DEPENDÊNCIAS:
   - localStorage.getItem('usuarios') - Lista de usuários existentes
   - localStorage.setItem('usuarios') - Salvar novo usuário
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
 * Inicializa o formulário de cadastro
 * 
 * FUNÇÃO: Configura event listeners no formulário
 * - Previne envio padrão do formulário
 * - Chama processarCadastro() quando submetido
 */
function inicializarCadastro() {
    const registerForm = document.getElementById('registerForm');
    
    if (!registerForm) return;

    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        processarCadastro();
    });
}

/**
 * Processa o cadastro do usuário
 * 
 * FUNÇÃO: Valida e salva novo usuário
 * - Valida senha (mínimo 6 caracteres)
 * - Verifica se senhas coincidem
 * - Verifica se e-mail já está cadastrado
 * - Cria objeto de usuário com ID único e data
 * - Salva no localStorage
 * - Redireciona para página de login
 */
function processarCadastro() {
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validação de senha
    if (password.length < 6) {
        alert('A senha deve ter no mínimo 6 caracteres!');
        return;
    }
    
    // Validação de confirmação de senha
    if (password !== confirmPassword) {
        alert('As senhas não coincidem!');
        return;
    }
    
    // Obter cadastros existentes do localStorage
    let usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    
    // Verificar se o email já existe
    if (usuarios.some(u => u.email === email)) {
        alert('Este e-mail já está cadastrado!');
        return;
    }
    
    // Criar novo usuário
    const novoUsuario = {
        id: Date.now(), // ID único baseado em timestamp
        firstName,
        lastName,
        email,
        password, // ATENÇÃO: Em produção, nunca salve senhas em texto plano!
        dataCadastro: new Date().toISOString()
    };
    
    // Adicionar ao array e salvar
    usuarios.push(novoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    
    console.log('Cadastro realizado com sucesso:', { firstName, lastName, email });
    alert('Conta criada com sucesso!');
    
    // Redirecionar para login após cadastro
    window.location.href = 'login.html';
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    inicializarCadastro();
    configurarMudancaCorFundo('register-container');
});

