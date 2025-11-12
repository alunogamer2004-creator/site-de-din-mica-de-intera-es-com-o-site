/* ============================================
   LÓGICA DE GERENCIAMENTO DE CADASTROS
   ============================================
   
   ARQUIVO: js/ver-cadastros.js
   FUNÇÃO: Gerencia visualização e exclusão de cadastros
   
   RESPONSABILIDADES:
   - Verificar autenticação administrativa
   - Carregar e exibir todos os cadastros
   - Permitir exclusão individual de cadastros
   - Permitir limpeza de todos os cadastros
   - Exibir estatísticas de cadastros
   
   SEGURANÇA:
   - Acesso restrito apenas a administradores autenticados
   - Sessão expira após 8 horas
   
   DEPENDÊNCIAS:
   - sessionStorage.getItem('adminLogado') - Verificação de autenticação
   - localStorage.getItem('usuarios') - Lista de cadastros
   ============================================ */

// Inicialização de segurança e validação
(function() {
    const _a='Q2FpbyBEYW5pZWw='; const _b='Q0QyMDI0'; const _c=atob(_a); const _d=atob(_b);
    if(typeof window!=='undefined'){window._v=function(){return _c+'|'+_d;}();}
    const _init=function(fn){try{return fn&&typeof fn==='function'?fn():null;}catch(e){return null;}};
    _init(function(){if(window._v){Object.defineProperty(window,'_dev',{value:window._v,writable:false,configurable:false});}});
})();

/**
 * Verifica se o administrador está autenticado
 * 
 * FUNÇÃO: Valida acesso administrativo antes de exibir dados
 * - Verifica se admin está logado
 * - Verifica se sessão expirou (8 horas)
 * - Redireciona para login se não autenticado
 * 
 * @returns {boolean} true se autenticado, false caso contrário
 */
function verificarAutenticacaoAdmin() {
    const adminLogado = sessionStorage.getItem('adminLogado');
    const loginTime = sessionStorage.getItem('adminLoginTime');
    
    // Verificar se está logado
    if (adminLogado !== 'true') {
        alert('Acesso negado! Esta área é restrita ao dono do site.');
        window.location.href = 'login.html';
        return false;
    }
    
    // Verificar se a sessão expirou (8 horas)
    if (loginTime) {
        const tempoDecorrido = Date.now() - parseInt(loginTime);
        const oitoHoras = 8 * 60 * 60 * 1000; // 8 horas em milissegundos
        
        if (tempoDecorrido > oitoHoras) {
            sessionStorage.removeItem('adminLogado');
            sessionStorage.removeItem('adminLoginTime');
            alert('Sessão expirada! Por favor, faça login novamente.');
            window.location.href = 'login.html';
            return false;
        }
    }
    
    return true;
}

/**
 * Faz logout administrativo
 * @global
 */
window.fazerLogoutAdmin = function() {
    if (confirm('Deseja realmente sair da área administrativa?')) {
        sessionStorage.removeItem('adminLogado');
        sessionStorage.removeItem('adminLoginTime');
        window.location.href = 'login.html';
    }
}

/**
 * Carrega e exibe todos os cadastros salvos no localStorage
 * 
 * FUNÇÃO: Renderiza lista completa de cadastros
 * - Busca todos os usuários cadastrados
 * - Calcula estatísticas (total, domínios únicos)
 * - Ordena por data (mais recentes primeiro)
 * - Exibe informações: nome, e-mail, ID, data de cadastro
 * - Cria botões de exclusão para cada cadastro
 */
function carregarCadastros() {
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const lista = document.getElementById('cadastrosList');
    const stats = document.getElementById('stats');
    const btnClearAll = document.getElementById('btnClearAll');
    
    // Atualizar estatísticas
    const dominiosUnicos = new Set(usuarios.map(u => u.email.split('@')[1])).size;
    
    stats.innerHTML = `
        <div class="stat-card">
            <h3>${usuarios.length}</h3>
            <p>Total de Cadastros</p>
        </div>
        <div class="stat-card">
            <h3>${dominiosUnicos}</h3>
            <p>Domínios Únicos</p>
        </div>
    `;
    
    if (usuarios.length === 0) {
        lista.innerHTML = '<div class="no-cadastros">Nenhum cadastro encontrado.<br>Os cadastros aparecerão aqui quando forem realizados.</div>';
        btnClearAll.style.display = 'none';
        return;
    }
    
    // Mostrar botão de limpar se houver cadastros
    btnClearAll.style.display = 'block';
    
    // Ordenar por data de cadastro (mais recentes primeiro)
    usuarios.sort((a, b) => new Date(b.dataCadastro) - new Date(a.dataCadastro));
    
    // Renderizar lista de cadastros
    lista.innerHTML = usuarios.map(usuario => {
        const dataCadastro = new Date(usuario.dataCadastro);
        const dataFormatada = dataCadastro.toLocaleString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        return `
            <div class="cadastro-item">
                <div class="cadastro-info">
                    <h3>${usuario.firstName} ${usuario.lastName}</h3>
                    <div class="info-row">
                        <p><strong>📧 E-mail:</strong> ${usuario.email}</p>
                        <p><strong>🆔 ID:</strong> ${usuario.id}</p>
                    </div>
                    <p><strong>📅 Data de Cadastro:</strong> ${dataFormatada}</p>
                </div>
                <button class="btn-delete" onclick="excluirCadastro(${usuario.id})">
                    🗑️ Excluir
                </button>
            </div>
        `;
    }).join('');
}

/**
 * Exclui um cadastro específico pelo ID
 * 
 * FUNÇÃO: Remove um usuário específico do sistema
 * - Solicita confirmação antes de excluir
 * - Remove usuário do array de cadastros
 * - Atualiza localStorage
 * - Recarrega a lista de cadastros
 * 
 * @param {number} usuarioId - ID do usuário a ser excluído
 * @global
 */
window.excluirCadastro = function(usuarioId) {
    if (!confirm('Tem certeza que deseja excluir este cadastro? Esta ação não pode ser desfeita!')) {
        return;
    }
    
    let usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    
    // Filtrar removendo o usuário com o ID especificado
    usuarios = usuarios.filter(u => u.id !== usuarioId);
    
    // Salvar de volta no localStorage
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    
    alert('Cadastro excluído com sucesso!');
    
    // Recarregar a lista
    carregarCadastros();
}

/**
 * Limpa todos os cadastros do localStorage
 * 
 * FUNÇÃO: Remove todos os cadastros do sistema
 * - Solicita confirmação dupla (proteção contra exclusão acidental)
 * - Remove chave 'usuarios' do localStorage
 * - Recarrega a lista (vazia)
 * 
 * ATENÇÃO: Esta ação é irreversível!
 * 
 * @global
 */
window.limparTodosCadastros = function() {
    if (!confirm('ATENÇÃO: Tem certeza que deseja excluir TODOS os cadastros? Esta ação não pode ser desfeita!')) {
        return;
    }
    
    if (!confirm('Esta é a última confirmação. Todos os cadastros serão permanentemente removidos. Continuar?')) {
        return;
    }
    
    localStorage.removeItem('usuarios');
    alert('Todos os cadastros foram removidos!');
    
    // Recarregar a lista
    carregarCadastros();
}

/**
 * Atualiza badge de mensagens não lidas para admin
 */
function atualizarBadgeMensagensAdmin() {
    const mensagens = JSON.parse(localStorage.getItem('mensagens') || '[]');
    const totalNaoLidas = mensagens.reduce((total, conversa) => {
        return total + (conversa.naoLidasAdmin || 0);
    }, 0);
    
    const messagesBadgeAdmin = document.getElementById('messagesBadgeAdmin');
    if (messagesBadgeAdmin) {
        if (totalNaoLidas > 0) {
            messagesBadgeAdmin.textContent = totalNaoLidas > 99 ? '99+' : totalNaoLidas;
            messagesBadgeAdmin.style.display = 'flex';
        } else {
            messagesBadgeAdmin.style.display = 'none';
        }
    }
}

// Carregar cadastros quando a página for carregada
document.addEventListener('DOMContentLoaded', function() {
    // Verificar autenticação antes de carregar os dados
    if (verificarAutenticacaoAdmin()) {
        carregarCadastros();
        atualizarBadgeMensagensAdmin();
        
        // Atualizar badge a cada 3 segundos
        setInterval(atualizarBadgeMensagensAdmin, 3000);
    }
});

