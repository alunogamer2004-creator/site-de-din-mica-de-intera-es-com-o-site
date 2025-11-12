/* ============================================
   LÓGICA DE AUTENTICAÇÃO ADMINISTRATIVA
   ============================================
   
   ARQUIVO: js/admin-login.js
   FUNÇÃO: Gerencia autenticação do administrador/dono do site
   
   RESPONSABILIDADES:
   - Inicializar formulário de login administrativo
   - Validar senha administrativa
   - Criar sessão administrativa
   - Redirecionar para área administrativa
   
   SEGURANÇA:
   - Senha padrão: admin123 (ALTERE EM PRODUÇÃO!)
   - Senha pode ser personalizada no localStorage
   - Sessão expira ao fechar navegador
   
   DEPENDÊNCIAS:
   - localStorage.getItem('adminPassword') - Senha personalizada
   - sessionStorage.setItem('adminLogado') - Sessão admin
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
 * Senha administrativa padrão
 * 
 * IMPORTANTE: Altere esta senha para uma senha segura em produção!
 * A senha padrão é: admin123
 * 
 * Para alterar a senha:
 * 1. Use a interface administrativa (admin-configuracoes.html)
 * 2. Ou defina manualmente: localStorage.setItem('adminPassword', 'sua-senha')
 */
const SENHA_ADMIN_PADRAO = 'admin123';

/**
 * Inicializa o formulário de login administrativo
 * 
 * FUNÇÃO: Configura event listeners no formulário
 * - Previne envio padrão do formulário
 * - Chama processarAdminLogin() quando submetido
 */
function inicializarAdminLogin() {
    const adminLoginForm = document.getElementById('adminLoginForm');
    
    if (!adminLoginForm) return;

    adminLoginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        processarAdminLogin();
    });
}

/**
 * Processa o login administrativo
 * 
 * FUNÇÃO: Valida senha e cria sessão administrativa
 * - Verifica senha (padrão ou personalizada)
 * - Cria sessão administrativa com timestamp
 * - Redireciona para área administrativa
 * - Exibe mensagem de erro se senha incorreta
 */
function processarAdminLogin() {
    const password = document.getElementById('adminPassword').value;
    
    // Verificar se a senha está correta
    // Em produção, você pode salvar a senha em um arquivo de configuração
    // ou usar um sistema mais seguro
    const senhaAdmin = localStorage.getItem('adminPassword') || SENHA_ADMIN_PADRAO;
    
    if (password !== senhaAdmin) {
        alert('Senha administrativa incorreta! Acesso negado.');
        document.getElementById('adminPassword').value = '';
        return;
    }
    
    // Login administrativo bem-sucedido
    // Salvar sessão administrativa (expira ao fechar o navegador)
    sessionStorage.setItem('adminLogado', 'true');
    sessionStorage.setItem('adminLoginTime', Date.now().toString());
    
    alert('Acesso administrativo concedido!');
    
    // Redirecionar para a página de gerenciamento
    window.location.href = 'ver-cadastros.html';
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    inicializarAdminLogin();
    configurarMudancaCorFundo('login-container');
});

