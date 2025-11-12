/* ============================================
   LÓGICA DE CONFIGURAÇÕES ADMINISTRATIVAS
   ============================================
   
   ARQUIVO: js/admin-configuracoes.js
   FUNÇÃO: Gerencia configurações e funcionalidades administrativas
   
   RESPONSABILIDADES:
   - Verificar autenticação administrativa
   - Permitir alteração de senha administrativa
   - Gerenciar estoque e exibir alertas
   - Exibir estatísticas de compras por usuário
   - Calcular totais, quantidades e tipos de produtos comprados
   
   FUNCIONALIDADES:
   - Alterar senha administrativa
   - Visualizar alertas de estoque baixo
   - Gerenciar estoque de produtos
   - Ver estatísticas detalhadas de compras
   - Repor estoque rapidamente
   
   DEPENDÊNCIAS:
   - sessionStorage.getItem('adminLogado') - Autenticação
   - localStorage.getItem('produtosSalvos') - Produtos adicionados
   - localStorage.getItem('produtos') - Produtos originais
   - localStorage.getItem('compras') - Histórico de compras
   - localStorage.getItem('notificacoesEstoque') - Notificações de estoque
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
 * FUNÇÃO: Valida acesso administrativo
 * - Verifica se admin está logado
 * - Redireciona para login se não autenticado
 * 
 * @returns {boolean} true se autenticado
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
 * Inicializa o formulário de alteração de senha administrativa
 * 
 * FUNÇÃO: Configura event listeners no formulário
 * - Previne envio padrão
 * - Chama alterarSenhaAdmin() quando submetido
 */
function inicializarAlteracaoSenhaAdmin() {
    const changeAdminPasswordForm = document.getElementById('changeAdminPasswordForm');
    
    if (!changeAdminPasswordForm) return;
    
    changeAdminPasswordForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alterarSenhaAdmin();
    });
}

/**
 * Altera a senha administrativa
 * 
 * FUNÇÃO: Permite alterar a senha do administrador
 * - Valida nova senha (mínimo 6 caracteres)
 * - Verifica se senhas coincidem
 * - Verifica senha atual antes de alterar
 * - Salva nova senha no localStorage
 * - Limpa formulário após sucesso
 */
function alterarSenhaAdmin() {
    const currentPassword = document.getElementById('currentAdminPassword').value;
    const newPassword = document.getElementById('newAdminPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewAdminPassword').value;
    
    // Validações
    if (newPassword.length < 6) {
        alert('A nova senha deve ter no mínimo 6 caracteres!');
        return;
    }
    
    if (newPassword !== confirmNewPassword) {
        alert('As senhas não coincidem!');
        return;
    }
    
    // Verificar senha atual
    const senhaAdminAtual = localStorage.getItem('adminPassword') || 'admin123';
    
    if (currentPassword !== senhaAdminAtual) {
        alert('Senha atual incorreta!');
        return;
    }
    
    // Salvar nova senha
    localStorage.setItem('adminPassword', newPassword);
    
    // Limpar formulário
    document.getElementById('changeAdminPasswordForm').reset();
    
    alert('Senha administrativa alterada com sucesso!');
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
 * Carrega e exibe estatísticas de compras por usuário
 * 
 * FUNÇÃO: Exibe estatísticas detalhadas de compras
 * - Total de compras por usuário
 * - Quantidade total de produtos comprados
 * - Tipos de produtos únicos
 * - Valor total gasto
 * - Lista detalhada de produtos comprados
 */
function carregarEstatisticasCompras() {
    const compras = JSON.parse(localStorage.getItem('compras') || '[]');
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const produtos = JSON.parse(localStorage.getItem('produtos') || '[]');
    
    const statsContainer = document.getElementById('comprasStats');
    
    if (compras.length === 0) {
        statsContainer.innerHTML = '<div class="no-compras">Nenhuma compra registrada ainda.</div>';
        return;
    }
    
    // Agrupar compras por usuário
    const comprasPorUsuario = {};
    
    compras.forEach(compra => {
        if (!comprasPorUsuario[compra.usuarioId]) {
            comprasPorUsuario[compra.usuarioId] = {
                usuarioId: compra.usuarioId,
                usuarioNome: compra.usuarioNome,
                usuarioEmail: compra.usuarioEmail,
                compras: [],
                totalGeral: 0,
                quantidadeTotal: 0,
                produtosUnicos: new Set()
            };
        }
        
        comprasPorUsuario[compra.usuarioId].compras.push(compra);
        comprasPorUsuario[compra.usuarioId].totalGeral += compra.total;
        
        compra.itens.forEach(item => {
            comprasPorUsuario[compra.usuarioId].quantidadeTotal += item.quantidade;
            comprasPorUsuario[compra.usuarioId].produtosUnicos.add(item.id);
        });
    });
    
    // Converter para array e ordenar por total geral (maior primeiro)
    const usuariosComCompras = Object.values(comprasPorUsuario).sort((a, b) => b.totalGeral - a.totalGeral);
    
    // Renderizar estatísticas
    statsContainer.innerHTML = usuariosComCompras.map(usuarioStats => {
        // Agrupar produtos comprados
        const produtosComprados = {};
        usuarioStats.compras.forEach(compra => {
            compra.itens.forEach(item => {
                if (!produtosComprados[item.id]) {
                    produtosComprados[item.id] = {
                        nome: item.nome,
                        quantidade: 0,
                        total: 0
                    };
                }
                produtosComprados[item.id].quantidade += item.quantidade;
                produtosComprados[item.id].total += item.preco * item.quantidade;
            });
        });
        
        const produtosList = Object.values(produtosComprados)
            .sort((a, b) => b.quantidade - a.quantidade)
            .map(produto => `
                <div class="product-item">
                    <span class="product-item-name">${produto.nome}</span>
                    <span class="product-item-info">
                        Qtd: ${produto.quantidade} | Total: R$ ${produto.total.toFixed(2).replace('.', ',')}
                    </span>
                </div>
            `).join('');
        
        return `
            <div class="user-stats-card">
                <div class="user-stats-header">
                    <h3>${usuarioStats.usuarioNome}</h3>
                    <span class="total-value">R$ ${usuarioStats.totalGeral.toFixed(2).replace('.', ',')}</span>
                </div>
                <div class="stats-info">
                    <div class="stat-item">
                        <div class="stat-item-label">Total de Compras</div>
                        <div class="stat-item-value">${usuarioStats.compras.length}</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-item-label">Quantidade de Produtos</div>
                        <div class="stat-item-value">${usuarioStats.quantidadeTotal}</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-item-label">Tipos de Produtos</div>
                        <div class="stat-item-value">${usuarioStats.produtosUnicos.size}</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-item-label">E-mail</div>
                        <div class="stat-item-value" style="font-size: 14px;">${usuarioStats.usuarioEmail}</div>
                    </div>
                </div>
                <div class="products-list">
                    <h4>📦 Produtos Comprados:</h4>
                    ${produtosList || '<p style="color: #999; font-size: 14px;">Nenhum produto específico</p>'}
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Carrega o gerenciamento de estoque
 * 
 * FUNÇÃO: Exibe alertas de estoque baixo e lista de produtos com estoque
 * - Verifica produtos com estoque baixo ou zerado
 * - Exibe alertas para reposição
 * - Lista todos os produtos com suas quantidades
 */
function carregarGerenciamentoEstoque() {
    const produtosSalvos = JSON.parse(localStorage.getItem('produtosSalvos') || '[]');
    const produtosOriginais = JSON.parse(localStorage.getItem('produtos') || '[]');
    const todosProdutos = [...produtosOriginais, ...produtosSalvos];
    
    const stockAlerts = document.getElementById('stockAlerts');
    const stockList = document.getElementById('stockList');
    
    if (!stockAlerts || !stockList) return;
    
    // Filtrar produtos com estoque baixo ou zerado
    const produtosBaixoEstoque = todosProdutos.filter(p => {
        const estoque = p.estoque !== undefined ? p.estoque : 0;
        const estoqueMinimo = p.estoqueMinimo !== undefined ? p.estoqueMinimo : 5;
        return estoque <= estoqueMinimo;
    });
    
    // Exibir alertas
    if (produtosBaixoEstoque.length > 0) {
        stockAlerts.innerHTML = produtosBaixoEstoque.map(produto => {
            const estoque = produto.estoque !== undefined ? produto.estoque : 0;
            const estoqueMinimo = produto.estoqueMinimo !== undefined ? produto.estoqueMinimo : 5;
            const status = estoque === 0 ? 'ESGOTADO' : 'ESTOQUE BAIXO';
            
            return `
                <div class="stock-alert">
                    <div class="stock-alert-info">
                        <div class="stock-alert-title">⚠️ ${status}: ${produto.emoji} ${produto.nome}</div>
                        <div class="stock-alert-details">
                            Estoque atual: ${estoque} | Mínimo recomendado: ${estoqueMinimo}
                        </div>
                    </div>
                    <a href="gerenciar-produtos.html" class="btn-replenish-stock" style="text-decoration: none; display: inline-block;">
                        Repor Estoque
                    </a>
                </div>
            `;
        }).join('');
    } else {
        stockAlerts.innerHTML = '<p style="color: #28a745; text-align: center; padding: 15px;">✅ Todos os produtos estão com estoque adequado!</p>';
    }
    
    // Exibir lista completa de estoque
    if (todosProdutos.length === 0) {
        stockList.innerHTML = '<p style="color: #999; text-align: center; padding: 20px;">Nenhum produto cadastrado.</p>';
        return;
    }
    
    stockList.innerHTML = todosProdutos.map(produto => {
        const estoque = produto.estoque !== undefined ? produto.estoque : 0;
        const estoqueMinimo = produto.estoqueMinimo !== undefined ? produto.estoqueMinimo : 5;
        const estoqueClass = estoque === 0 ? 'out-of-stock' : (estoque <= estoqueMinimo ? 'low-stock' : '');
        const quantidadeClass = estoque === 0 ? 'out' : (estoque <= estoqueMinimo ? 'low' : '');
        
        return `
            <div class="stock-item ${estoqueClass}">
                <div class="stock-item-info">
                    <div class="stock-item-name">${produto.emoji} ${produto.nome}</div>
                    <div class="stock-item-details">
                        Mínimo: ${estoqueMinimo} | Preço: R$ ${produto.preco.toFixed(2).replace('.', ',')}
                    </div>
                </div>
                <div class="stock-quantity ${quantidadeClass}">
                    ${estoque}
                </div>
                <div class="stock-actions">
                    <button class="btn-edit-stock" onclick="window.location.href='gerenciar-produtos.html'">✏️ Editar</button>
                    <button class="btn-quick-replenish" onclick="reporEstoqueRapido(${produto.id})">➕ +10</button>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Repõe estoque rapidamente (+10 unidades)
 * @param {number} produtoId - ID do produto
 * @global
 */
window.reporEstoqueRapido = function(produtoId) {
    const produtosSalvos = JSON.parse(localStorage.getItem('produtosSalvos') || '[]');
    const produtosOriginais = JSON.parse(localStorage.getItem('produtos') || '[]');
    
    // Verificar em produtos salvos
    const indexSalvos = produtosSalvos.findIndex(p => p.id === produtoId);
    if (indexSalvos !== -1) {
        produtosSalvos[indexSalvos].estoque = (produtosSalvos[indexSalvos].estoque || 0) + 10;
        localStorage.setItem('produtosSalvos', JSON.stringify(produtosSalvos));
    } else {
        // Verificar em produtos originais
        const indexOriginais = produtosOriginais.findIndex(p => p.id === produtoId);
        if (indexOriginais !== -1) {
            if (!produtosOriginais[indexOriginais].estoque) {
                produtosOriginais[indexOriginais].estoque = 0;
            }
            produtosOriginais[indexOriginais].estoque += 10;
            localStorage.setItem('produtos', JSON.stringify(produtosOriginais));
        }
    }
    
    alert('Estoque reposto! +10 unidades adicionadas.');
    carregarGerenciamentoEstoque();
}

/**
 * Verifica e salva notificações de estoque baixo
 * 
 * FUNÇÃO: Salva notificações quando estoque fica baixo
 * - Verifica estoque após compras
 * - Salva notificações no localStorage
 * - Pode ser consultado pelo admin
 */
function verificarNotificacoesEstoque() {
    const produtosSalvos = JSON.parse(localStorage.getItem('produtosSalvos') || '[]');
    const produtosOriginais = JSON.parse(localStorage.getItem('produtos') || '[]');
    const todosProdutos = [...produtosOriginais, ...produtosSalvos];
    
    const notificacoes = JSON.parse(localStorage.getItem('notificacoesEstoque') || '[]');
    const agora = new Date().toISOString();
    
    todosProdutos.forEach(produto => {
        const estoque = produto.estoque !== undefined ? produto.estoque : 0;
        const estoqueMinimo = produto.estoqueMinimo !== undefined ? produto.estoqueMinimo : 5;
        
        if (estoque <= estoqueMinimo) {
            // Verificar se já existe notificação recente (últimas 24h)
            const notificacaoExistente = notificacoes.find(n => 
                n.produtoId === produto.id && 
                new Date(n.data) > new Date(Date.now() - 24 * 60 * 60 * 1000)
            );
            
            if (!notificacaoExistente) {
                notificacoes.push({
                    id: Date.now(),
                    produtoId: produto.id,
                    produtoNome: produto.nome,
                    estoque: estoque,
                    estoqueMinimo: estoqueMinimo,
                    data: agora,
                    lida: false
                });
            }
        }
    });
    
    localStorage.setItem('notificacoesEstoque', JSON.stringify(notificacoes));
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

/**
 * INICIALIZAÇÃO DO SISTEMA ADMINISTRATIVO
 * 
 * FUNÇÃO: Inicializa todas as funcionalidades administrativas
 * - Verifica autenticação do administrador
 * - Inicializa formulário de alteração de senha
 * - Carrega gerenciamento de estoque
 * - Carrega estatísticas de compras
 * - Atualiza badge de mensagens
 */
document.addEventListener('DOMContentLoaded', function() {
    if (verificarAutenticacaoAdmin()) {
        inicializarAlteracaoSenhaAdmin();
        carregarGerenciamentoEstoque();
        carregarEstatisticasCompras();
        atualizarBadgeMensagensAdmin();
        
        // Verificar notificações
        verificarNotificacoesEstoque();
        
        // Atualizar badge de mensagens a cada 3 segundos
        setInterval(atualizarBadgeMensagensAdmin, 3000);
    }
});

