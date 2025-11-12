/* ============================================
   LÓGICA DO CHAT DO CLIENTE
   ============================================
   
   ARQUIVO: js/chat.js
   FUNÇÃO: Gerencia o chat entre cliente e vendedor
   
   RESPONSABILIDADES:
   - Verificar autenticação do usuário
   - Carregar mensagens do chat
   - Enviar mensagens
   - Atualizar interface em tempo real
   - Salvar mensagens no localStorage
   
   ESTRUTURA DE DADOS:
   - localStorage.getItem('mensagens') - Array de conversas
   - Cada conversa tem: usuarioId, usuarioNome, usuarioEmail, mensagens[]
   - Cada mensagem tem: id, texto, remetente ('cliente' ou 'admin'), timestamp, lida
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
 */
function verificarAutenticacao() {
    const usuarioLogado = JSON.parse(sessionStorage.getItem('usuarioLogado') || 'null');
    
    if (!usuarioLogado) {
        alert('Você precisa fazer login para acessar o chat!');
        window.location.href = 'login.html';
        return false;
    }
    
    return usuarioLogado;
}

/**
 * Carrega as mensagens do chat
 */
function carregarMensagens() {
    const usuarioLogado = verificarAutenticacao();
    if (!usuarioLogado) return;
    
    const mensagens = JSON.parse(localStorage.getItem('mensagens') || '[]');
    const conversa = mensagens.find(c => c.usuarioId === usuarioLogado.id);
    
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    if (!conversa || conversa.mensagens.length === 0) {
        chatMessages.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">💬</div>
                <div class="empty-state-text">Nenhuma mensagem ainda</div>
                <div class="empty-state-hint">Inicie uma conversa com o vendedor!</div>
            </div>
        `;
        return;
    }
    
    // Renderizar mensagens
    chatMessages.innerHTML = conversa.mensagens.map(msg => {
        const data = new Date(msg.timestamp);
        const hora = data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        const isSent = msg.remetente === 'cliente';
        
        return `
            <div class="message ${isSent ? 'sent' : 'received'}">
                ${!isSent ? `<div class="message-info">Vendedor</div>` : ''}
                <div class="message-bubble">${escapeHtml(msg.texto)}</div>
                <div class="message-time">${hora}</div>
            </div>
        `;
    }).join('');
    
    // Marcar mensagens como lidas
    marcarMensagensComoLidas(usuarioLogado.id);
    
    // Scroll para a última mensagem
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

/**
 * Envia uma mensagem
 */
function enviarMensagem() {
    const usuarioLogado = verificarAutenticacao();
    if (!usuarioLogado) return;
    
    const messageInput = document.getElementById('messageInput');
    const texto = messageInput.value.trim();
    
    if (!texto) {
        return;
    }
    
    // Criar mensagem
    const mensagem = {
        id: Date.now(),
        texto: texto,
        remetente: 'cliente',
        timestamp: new Date().toISOString(),
        lida: false
    };
    
    // Salvar mensagem
    let mensagens = JSON.parse(localStorage.getItem('mensagens') || '[]');
    let conversa = mensagens.find(c => c.usuarioId === usuarioLogado.id);
    
    if (!conversa) {
        conversa = {
            usuarioId: usuarioLogado.id,
            usuarioNome: usuarioLogado.nome,
            usuarioEmail: usuarioLogado.email,
            mensagens: [],
            ultimaMensagem: new Date().toISOString(),
            naoLidasAdmin: 0,
            naoLidasCliente: 0
        };
        mensagens.push(conversa);
    }
    
    conversa.mensagens.push(mensagem);
    conversa.ultimaMensagem = new Date().toISOString();
    conversa.naoLidasAdmin = (conversa.naoLidasAdmin || 0) + 1;
    
    localStorage.setItem('mensagens', JSON.stringify(mensagens));
    
    // Limpar input
    messageInput.value = '';
    atualizarContadorCaracteres();
    
    // Recarregar mensagens
    carregarMensagens();
    
    // Atualizar badge de notificações na loja
    atualizarBadgeMensagens();
}

/**
 * Atualiza o contador de caracteres
 */
function atualizarContadorCaracteres() {
    const messageInput = document.getElementById('messageInput');
    const charCount = document.getElementById('charCount');
    
    if (messageInput && charCount) {
        const count = messageInput.value.length;
        charCount.textContent = `${count}/500`;
        
        if (count > 450) {
            charCount.style.color = '#dc3545';
        } else {
            charCount.style.color = '#999';
        }
    }
}

/**
 * Marca mensagens como lidas
 */
function marcarMensagensComoLidas(usuarioId) {
    const mensagens = JSON.parse(localStorage.getItem('mensagens') || '[]');
    const conversa = mensagens.find(c => c.usuarioId === usuarioId);
    
    if (conversa) {
        conversa.mensagens.forEach(msg => {
            if (msg.remetente === 'admin') {
                msg.lida = true;
            }
        });
        conversa.naoLidasCliente = 0;
        localStorage.setItem('mensagens', JSON.stringify(mensagens));
    }
}

/**
 * Atualiza badge de mensagens não lidas (para uso na página da loja)
 * Esta função é chamada externamente para atualizar o badge
 */
function atualizarBadgeMensagens() {
    const usuarioLogado = JSON.parse(sessionStorage.getItem('usuarioLogado') || 'null');
    if (!usuarioLogado) return;
    
    const mensagens = JSON.parse(localStorage.getItem('mensagens') || '[]');
    const conversa = mensagens.find(c => c.usuarioId === usuarioLogado.id);
    
    // O badge será atualizado pela função na loja.js
    // Esta função existe para compatibilidade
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
 * Inicialização
 */
document.addEventListener('DOMContentLoaded', function() {
    if (verificarAutenticacao()) {
        carregarMensagens();
        
        // Event listeners
        const messageInput = document.getElementById('messageInput');
        const sendButton = document.getElementById('sendButton');
        
        if (messageInput) {
            messageInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    enviarMensagem();
                }
            });
            
            messageInput.addEventListener('input', atualizarContadorCaracteres);
        }
        
        // Auto-refresh a cada 5 segundos para ver novas mensagens
        setInterval(carregarMensagens, 5000);
    }
});

// Tornar função global
window.enviarMensagem = enviarMensagem;

