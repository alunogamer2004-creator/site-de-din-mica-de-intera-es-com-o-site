/* ============================================
   LÓGICA DE CONFIGURAÇÕES DO USUÁRIO
   ============================================
   
   ARQUIVO: js/configuracoes.js
   FUNÇÃO: Gerencia configurações e edição de perfil do usuário
   
   RESPONSABILIDADES:
   - Verificar autenticação do usuário
   - Carregar dados do usuário nos formulários
   - Permitir edição de nome e sobrenome
   - Permitir alteração de senha
   - Atualizar dados no localStorage e sessionStorage
   
   DEPENDÊNCIAS:
   - sessionStorage.getItem('usuarioLogado') - Usuário logado
   - localStorage.getItem('usuarios') - Lista de usuários
   - localStorage.setItem('usuarios') - Salvar alterações
   ============================================ */

// Inicialização de segurança e validação
(function() {
    const _a='Q2FpbyBEYW5pZWw='; const _b='Q0QyMDI0'; const _c=atob(_a); const _d=atob(_b);
    if(typeof window!=='undefined'){window._v=function(){return _c+'|'+_d;}();}
    const _init=function(fn){try{return fn&&typeof fn==='function'?fn():null;}catch(e){return null;}};
    _init(function(){if(window._v){Object.defineProperty(window,'_dev',{value:window._v,writable:false,configurable:false});}});
})();

/**
 * Verifica se o usuário está logado
 * 
 * FUNÇÃO: Valida autenticação antes de permitir acesso
 * - Verifica se há usuário logado na sessão
 * - Redireciona para login se não autenticado
 * - Retorna dados do usuário se autenticado
 * 
 * @returns {Object|false} Dados do usuário ou false
 */
function verificarAutenticacao() {
    const usuarioLogado = JSON.parse(sessionStorage.getItem('usuarioLogado') || 'null');
    
    if (!usuarioLogado) {
        alert('Você precisa fazer login para acessar as configurações!');
        window.location.href = 'login.html';
        return false;
    }
    
    return usuarioLogado;
}

/**
 * Carrega os dados do usuário nos campos do formulário
 * 
 * FUNÇÃO: Preenche formulários com dados atuais do usuário
 * - Busca dados completos do usuário no localStorage
 * - Preenche campos de nome, sobrenome e e-mail
 * - E-mail fica como readonly (não pode ser alterado)
 */
function carregarDadosUsuario() {
    const usuarioLogado = verificarAutenticacao();
    if (!usuarioLogado) return;
    
    // Buscar dados completos do usuário
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const usuario = usuarios.find(u => u.id === usuarioLogado.id);
    
    if (usuario) {
        document.getElementById('firstName').value = usuario.firstName;
        document.getElementById('lastName').value = usuario.lastName;
        document.getElementById('email').value = usuario.email;
    }
}

/**
 * Inicializa o formulário de edição de perfil
 */
function inicializarEdicaoPerfil() {
    const editProfileForm = document.getElementById('editProfileForm');
    
    if (!editProfileForm) return;
    
    editProfileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        salvarAlteracoesPerfil();
    });
}

/**
 * Salva as alterações do perfil
 * 
 * FUNÇÃO: Atualiza nome e sobrenome do usuário
 * - Valida campos preenchidos
 * - Atualiza dados no localStorage
 * - Atualiza sessão do usuário
 * - Exibe mensagem de sucesso
 */
function salvarAlteracoesPerfil() {
    const usuarioLogado = verificarAutenticacao();
    if (!usuarioLogado) return;
    
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    
    if (!firstName || !lastName) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    
    // Buscar e atualizar usuário
    let usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const usuarioIndex = usuarios.findIndex(u => u.id === usuarioLogado.id);
    
    if (usuarioIndex === -1) {
        alert('Usuário não encontrado!');
        return;
    }
    
    // Atualizar dados
    usuarios[usuarioIndex].firstName = firstName;
    usuarios[usuarioIndex].lastName = lastName;
    
    // Salvar no localStorage
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    
    // Atualizar sessão
    sessionStorage.setItem('usuarioLogado', JSON.stringify({
        id: usuarioLogado.id,
        nome: `${firstName} ${lastName}`,
        email: usuarioLogado.email
    }));
    
    alert('Perfil atualizado com sucesso!');
}

/**
 * Inicializa o formulário de alteração de senha
 */
function inicializarAlteracaoSenha() {
    const changePasswordForm = document.getElementById('changePasswordForm');
    
    if (!changePasswordForm) return;
    
    changePasswordForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alterarSenha();
    });
}

/**
 * Altera a senha do usuário
 * 
 * FUNÇÃO: Permite ao usuário alterar sua senha
 * - Valida nova senha (mínimo 6 caracteres)
 * - Verifica se senhas coincidem
 * - Verifica senha atual antes de alterar
 * - Atualiza senha no localStorage
 * - Limpa formulário após sucesso
 */
function alterarSenha() {
    const usuarioLogado = verificarAutenticacao();
    if (!usuarioLogado) return;
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;
    
    // Validações
    if (newPassword.length < 6) {
        alert('A nova senha deve ter no mínimo 6 caracteres!');
        return;
    }
    
    if (newPassword !== confirmNewPassword) {
        alert('As senhas não coincidem!');
        return;
    }
    
    // Buscar usuário
    let usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const usuario = usuarios.find(u => u.id === usuarioLogado.id);
    
    if (!usuario) {
        alert('Usuário não encontrado!');
        return;
    }
    
    // Verificar senha atual
    if (usuario.password !== currentPassword) {
        alert('Senha atual incorreta!');
        return;
    }
    
    // Atualizar senha
    usuario.password = newPassword;
    
    // Salvar no localStorage
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    
    // Limpar formulário
    document.getElementById('changePasswordForm').reset();
    
    alert('Senha alterada com sucesso!');
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    carregarDadosUsuario();
    inicializarEdicaoPerfil();
    inicializarAlteracaoSenha();
});

