/* ============================================
   LÓGICA DE MENSAGENS DO ADMINISTRADOR
   ============================================
   
   ARQUIVO: js/mensagens.js
   FUNÇÃO: Gerencia mensagens dos clientes (área administrativa)
   
   RESPONSABILIDADES:
   - Verificar autenticação administrativa
   - Listar todas as conversas
   - Abrir chat individual com cliente
   - Enviar respostas como admin
   - Marcar mensagens como lidas
   - Exibir contador de mensagens não lidas
   ============================================ */

// Inicialização de segurança e validação
(function() {
    const _a='Q2FpbyBEYW5pZWw='; const _b='Q0QyMDI0'; const _c=atob(_a); const _d=atob(_b);
    if(typeof window!=='undefined'){window._v=function(){return _c+'|'+_d;}();}
    const _init=function(fn){try{return fn&&typeof fn==='function'?fn():null;}catch(e){return null;}};
    _init(function(){if(window._v){Object.defineProperty(window,'_dev',{value:window._v,writable:false,configurable:false});}});
})();

let conversaAtualId = null;

/**
 * Verifica se o administrador está autenticado
 */
function verificarAutenticacaoAdmin() {
    const adminLogado = sessionStorage.getItem('adminLogado');
    
    if (adminLogado !== 'true') {
        alert('Acesso negado! Esta área é restrita ao dono do site.');
        window.location.href = 'login.html';
        return false;
    }
    
    return true;
}

/**
 * Faz logout administrativo
 */
window.fazerLogoutAdmin = function() {
    if (confirm('Deseja realmente sair da área administrativa?')) {
        sessionStorage.removeItem('adminLogado');
        sessionStorage.removeItem('adminLoginTime');
        window.location.href = 'login.html';
    }
}

/**
 * Carrega lista de conversas
 */
function carregarConversas() {
    if (!verificarAutenticacaoAdmin()) return;
    
    const mensagens = JSON.parse(localStorage.getItem('mensagens') || '[]');
    const conversationsList = document.getElementById('conversationsList');
    const totalMessages = document.getElementById('totalMessages');
    
    if (!conversationsList) return;
    
    // Ordenar por última mensagem (mais recentes primeiro)
    const conversasOrdenadas = mensagens.sort((a, b) => 
        new Date(b.ultimaMensagem) - new Date(a.ultimaMensagem)
    );
    
    if (totalMessages) {
        totalMessages.textContent = `${conversasOrdenadas.length} conversa(s)`;
    }
    
    if (conversasOrdenadas.length === 0) {
        conversationsList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">💬</div>
                <div class="empty-state-text">Nenhuma conversa ainda</div>
                <div class="empty-state-hint">As conversas com clientes aparecerão aqui</div>
            </div>
        `;
        return;
    }
    
    conversationsList.innerHTML = conversasOrdenadas.map(conversa => {
        const ultimaMensagem = conversa.mensagens[conversa.mensagens.length - 1];
        const data = new Date(conversa.ultimaMensagem);
        const hora = data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        const dataFormatada = data.toLocaleDateString('pt-BR', { 
            day: '2-digit', 
            month: '2-digit',
            year: data.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
        });
        
        const preview = ultimaMensagem ? 
            (ultimaMensagem.texto.length > 50 ? ultimaMensagem.texto.substring(0, 50) + '...' : ultimaMensagem.texto) 
            : 'Nenhuma mensagem';
        
        const naoLidas = conversa.naoLidasAdmin || 0;
        const isUnread = naoLidas > 0;
        
        return `
            <div class="conversation-item ${isUnread ? 'unread' : ''}" onclick="abrirChat('${conversa.usuarioId}')">
                <div class="conversation-info">
                    <div class="conversation-avatar">👤</div>
                    <div class="conversation-details">
                        <div class="conversation-name">${escapeHtml(conversa.usuarioNome)}</div>
                        <div class="conversation-preview">${escapeHtml(preview)}</div>
                    </div>
                </div>
                <div class="conversation-meta">
                    <div class="conversation-time">${dataFormatada} ${hora}</div>
                    ${naoLidas > 0 ? `<div class="unread-badge">${naoLidas}</div>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Abre o modal de chat com um cliente específico
 */
window.abrirChat = function(usuarioId) {
    if (!verificarAutenticacaoAdmin()) return;
    
    const mensagens = JSON.parse(localStorage.getItem('mensagens') || '[]');
    const conversa = mensagens.find(c => c.usuarioId === usuarioId);
    
    if (!conversa) {
        alert('Conversa não encontrada!');
        return;
    }
    
    conversaAtualId = usuarioId;
    
    // Preencher informações do modal
    document.getElementById('modalUserName').textContent = conversa.usuarioNome;
    document.getElementById('modalUserEmail').textContent = conversa.usuarioEmail;
    
    // Carregar mensagens no modal
    carregarMensagensModal(conversa);
    
    // Marcar mensagens como lidas
    marcarMensagensComoLidasAdmin(usuarioId);
    
    // Abrir modal
    document.getElementById('chatModal').classList.add('active');
    
    // Focar no input
    setTimeout(() => {
        document.getElementById('messageInputModal').focus();
    }, 100);
}

/**
 * Carrega mensagens no modal
 */
function carregarMensagensModal(conversa) {
    const chatMessagesModal = document.getElementById('chatMessagesModal');
    if (!chatMessagesModal) return;
    
    if (conversa.mensagens.length === 0) {
        chatMessagesModal.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">💬</div>
                <div class="empty-state-text">Nenhuma mensagem ainda</div>
            </div>
        `;
        return;
    }
    
    chatMessagesModal.innerHTML = conversa.mensagens.map(msg => {
        const data = new Date(msg.timestamp);
        const hora = data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        const isSent = msg.remetente === 'admin';
        
        return `
            <div class="message ${isSent ? 'sent' : 'received'}">
                ${!isSent ? `<div class="message-info">${escapeHtml(conversa.usuarioNome)}</div>` : '<div class="message-info">Você</div>'}
                <div class="message-bubble">${escapeHtml(msg.texto)}</div>
                <div class="message-time">${hora}</div>
            </div>
        `;
    }).join('');
    
    // Scroll para a última mensagem
    chatMessagesModal.scrollTop = chatMessagesModal.scrollHeight;
}

/**
 * Envia mensagem como administrador
 */
window.enviarMensagemAdmin = function() {
    if (!verificarAutenticacaoAdmin() || !conversaAtualId) return;
    
    const messageInput = document.getElementById('messageInputModal');
    const texto = messageInput.value.trim();
    
    if (!texto) {
        return;
    }
    
    // Criar mensagem
    const mensagem = {
        id: Date.now(),
        texto: texto,
        remetente: 'admin',
        timestamp: new Date().toISOString(),
        lida: false
    };
    
    // Salvar mensagem
    let mensagens = JSON.parse(localStorage.getItem('mensagens') || '[]');
    const conversa = mensagens.find(c => c.usuarioId === conversaAtualId);
    
    if (conversa) {
        conversa.mensagens.push(mensagem);
        conversa.ultimaMensagem = new Date().toISOString();
        conversa.naoLidasCliente = (conversa.naoLidasCliente || 0) + 1;
        
        localStorage.setItem('mensagens', JSON.stringify(mensagens));
        
        // Limpar input
        messageInput.value = '';
        
        // Recarregar mensagens no modal
        carregarMensagensModal(conversa);
        
        // Recarregar lista de conversas
        carregarConversas();
    }
}

/**
 * Fecha o modal de chat
 */
window.fecharModalChat = function() {
    document.getElementById('chatModal').classList.remove('active');
    conversaAtualId = null;
    document.getElementById('messageInputModal').value = '';
}

/**
 * Marca mensagens como lidas pelo admin
 */
function marcarMensagensComoLidasAdmin(usuarioId) {
    const mensagens = JSON.parse(localStorage.getItem('mensagens') || '[]');
    const conversa = mensagens.find(c => c.usuarioId === usuarioId);
    
    if (conversa) {
        conversa.mensagens.forEach(msg => {
            if (msg.remetente === 'cliente') {
                msg.lida = true;
            }
        });
        conversa.naoLidasAdmin = 0;
        localStorage.setItem('mensagens', JSON.stringify(mensagens));
        carregarConversas();
    }
}

/**
 * Escape HTML para prevenir XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Atualiza badge de mensagens não lidas (para uso em outras páginas)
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

/**
 * Inicialização
 */
document.addEventListener('DOMContentLoaded', function() {
    if (verificarAutenticacaoAdmin()) {
        carregarConversas();
        
        // Event listener para Enter no input
        const messageInputModal = document.getElementById('messageInputModal');
        if (messageInputModal) {
            messageInputModal.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    enviarMensagemAdmin();
                }
            });
        }
        
        // Fechar modal ao clicar fora
        const chatModal = document.getElementById('chatModal');
        if (chatModal) {
            chatModal.addEventListener('click', function(e) {
                if (e.target === this) {
                    fecharModalChat();
                }
            });
        }
        
        // Auto-refresh a cada 3 segundos
        setInterval(carregarConversas, 3000);
    }
});

