/* ============================================
   LÓGICA DA LOJA DE TERNOS
   ============================================ */

// Inicialização de segurança e validação
(function() {
    const _a='Q2FpbyBEYW5pZWw='; const _b='Q0QyMDI0'; const _c=atob(_a); const _d=atob(_b);
    if(typeof window!=='undefined'){window._v=function(){return _c+'|'+_d;}();}
    const _init=function(fn){try{return fn&&typeof fn==='function'?fn():null;}catch(e){return null;}};
    _init(function(){if(window._v){Object.defineProperty(window,'_dev',{value:window._v,writable:false,configurable:false});}});
})();

/**
 * PRODUTOS DA LOJA
 * 
 * ESTRUTURA DE UM PRODUTO:
 * - id: número único identificador
 * - nome: nome do produto
 * - descricao: descrição detalhada
 * - preco: preço em reais (número decimal)
 * - emoji: emoji/ícone do produto (usado se não houver imagem)
 * - imagem: URL da imagem do produto (opcional)
 * - cores: array de cores disponíveis [{ nome: string, codigo: string }]
 * - corSelecionada: cor padrão selecionada (código hexadecimal)
 * 
 * COMO ADICIONAR PRODUTOS:
 * 1. Adicione um novo objeto ao array abaixo
 * 2. Use um ID único (número sequencial)
 * 3. Defina cores disponíveis no array 'cores'
 * 4. Para imagens, use 'imagem' ou deixe vazio para usar emoji
 * 
 * EXEMPLO DE PRODUTO COM IMAGEM E CORES:
 * {
 *     id: 7,
 *     nome: 'Terno Novo',
 *     descricao: 'Descrição...',
 *     preco: 1299.90,
 *     emoji: '👔',
 *     imagem: 'imagens/terno-novo.jpg',
 *     cores: [
 *         { nome: 'Preto', codigo: '#000000' },
 *         { nome: 'Azul', codigo: '#0066CC' }
 *     ],
 *     corSelecionada: '#000000'
 * }
 */
const produtos = [
    {
        id: 1,
        nome: 'Terno Clássico Preto',
        descricao: 'Terno elegante em lã premium, perfeito para eventos formais e reuniões importantes.',
        preco: 899.90,
        emoji: '👔',
        imagem: '', // Adicione URL da imagem aqui
        cores: [
            { nome: 'Preto', codigo: '#000000' },
            { nome: 'Cinza Escuro', codigo: '#333333' },
            { nome: 'Azul Marinho', codigo: '#000080' }
        ],
        corSelecionada: '#000000'
    },
    {
        id: 2,
        nome: 'Terno Azul Marinho',
        descricao: 'Terno moderno em azul marinho, ideal para casamentos e cerimônias especiais.',
        preco: 1099.90,
        emoji: '🎩',
        imagem: '',
        cores: [
            { nome: 'Azul Marinho', codigo: '#000080' },
            { nome: 'Azul Claro', codigo: '#0066CC' },
            { nome: 'Preto', codigo: '#000000' }
        ],
        corSelecionada: '#000080'
    },
    {
        id: 3,
        nome: 'Terno Cinza Executivo',
        descricao: 'Terno profissional em cinza, perfeito para o ambiente corporativo.',
        preco: 799.90,
        emoji: '💼',
        imagem: '',
        cores: [
            { nome: 'Cinza', codigo: '#808080' },
            { nome: 'Cinza Escuro', codigo: '#333333' },
            { nome: 'Preto', codigo: '#000000' }
        ],
        corSelecionada: '#808080'
    },
    {
        id: 4,
        nome: 'Terno Slim Fit',
        descricao: 'Terno moderno com corte slim fit, para quem busca estilo e conforto.',
        preco: 949.90,
        emoji: '✨',
        imagem: '',
        cores: [
            { nome: 'Preto', codigo: '#000000' },
            { nome: 'Cinza', codigo: '#808080' },
            { nome: 'Azul', codigo: '#0066CC' }
        ],
        corSelecionada: '#000000'
    },
    {
        id: 5,
        nome: 'Terno de Gala',
        descricao: 'Terno de alta qualidade para ocasiões muito especiais e eventos de gala.',
        preco: 1499.90,
        emoji: '🎭',
        imagem: '',
        cores: [
            { nome: 'Preto', codigo: '#000000' },
            { nome: 'Branco', codigo: '#FFFFFF' },
            { nome: 'Azul Escuro', codigo: '#000033' }
        ],
        corSelecionada: '#000000'
    },
    {
        id: 6,
        nome: 'Terno Social',
        descricao: 'Terno versátil para uso diário, combinando elegância e praticidade.',
        preco: 649.90,
        emoji: '👨‍💼',
        imagem: '',
        cores: [
            { nome: 'Cinza', codigo: '#808080' },
            { nome: 'Preto', codigo: '#000000' },
            { nome: 'Marrom', codigo: '#8B4513' }
        ],
        corSelecionada: '#808080'
    }
];

/**
 * Carregar produtos salvos no localStorage (se houver)
 * Permite adicionar produtos via interface administrativa
 * 
 * NOTA: Esta função não modifica o array produtos original.
 * Os produtos são carregados dinamicamente em renderizarProdutos().
 */
function carregarProdutosSalvos() {
    // Esta função não é mais necessária, mas é mantida para compatibilidade
    // Os produtos são carregados dinamicamente quando necessário
    return;
}

/**
 * CARRINHO DE COMPRAS
 * 
 * ESTRUTURA DE UM ITEM NO CARRINHO:
 * - id: ID do produto
 * - nome: Nome do produto
 * - preco: Preço unitário
 * - quantidade: Quantidade do item
 * - cor: Código hexadecimal da cor selecionada
 * - corNome: Nome da cor selecionada
 * 
 * ARMAZENAMENTO:
 * - Salvo em localStorage.getItem('carrinho')
 * - Persiste entre sessões do navegador
 * - Limpo após finalizar compra
 */
let carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');

/**
 * Verifica se o usuário está logado
 * 
 * FUNÇÃO: Valida autenticação antes de permitir acesso à loja
 * - Verifica se há usuário logado na sessão
 * - Redireciona para login se não autenticado
 * - Atualiza nome do usuário no header se autenticado
 * 
 * @returns {boolean} true se autenticado, false caso contrário
 */
function verificarAutenticacao() {
    const usuarioLogado = JSON.parse(sessionStorage.getItem('usuarioLogado') || 'null');
    const adminPreviewMode = sessionStorage.getItem('adminPreviewMode');
    
    if (!usuarioLogado) {
        alert('Você precisa fazer login para acessar a loja!');
        window.location.href = 'login.html';
        return false;
    } else {
        // Verificar se está em modo de visualização administrativa
        if (adminPreviewMode === 'true' && usuarioLogado.id === 'admin-preview') {
            // Adicionar indicador visual de modo de visualização
            const userNameElement = document.getElementById('userName');
            if (userNameElement) {
                userNameElement.textContent = '👁️ ' + usuarioLogado.nome;
                userNameElement.style.color = '#17a2b8';
                userNameElement.title = 'Modo de Visualização - Você está visualizando como um cliente veria a loja';
            }
            
            // Adicionar banner de visualização no topo
            adicionarBannerVisualizacao();
        } else {
            document.getElementById('userName').textContent = usuarioLogado.nome;
        }
        return true;
    }
}

/**
 * Adiciona banner indicando modo de visualização administrativa
 */
function adicionarBannerVisualizacao() {
    // Verificar se o banner já existe
    if (document.getElementById('adminPreviewBanner')) {
        return;
    }
    
    const banner = document.createElement('div');
    banner.id = 'adminPreviewBanner';
    banner.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        background: linear-gradient(135deg, #17a2b8 0%, #138496 100%);
        color: white;
        padding: 12px 20px;
        text-align: center;
        font-weight: 600;
        font-size: 14px;
        z-index: 10000;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
    `;
    banner.innerHTML = `
        <span>👁️</span>
        <span>Modo de Visualização - Você está visualizando como um cliente veria a loja</span>
        <button onclick="fecharBannerVisualizacao()" style="
            background: rgba(255, 255, 255, 0.2);
            border: 1px solid rgba(255, 255, 255, 0.3);
            color: white;
            padding: 4px 12px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
            margin-left: 10px;
        ">✕ Fechar</button>
    `;
    
    document.body.insertBefore(banner, document.body.firstChild);
    
    // Ajustar padding do body para não sobrepor conteúdo
    document.body.style.paddingTop = '50px';
}

/**
 * Fecha o banner de visualização
 * @global
 */
window.fecharBannerVisualizacao = function() {
    const banner = document.getElementById('adminPreviewBanner');
    if (banner) {
        banner.remove();
        document.body.style.paddingTop = '0';
    }
}

/**
 * Renderiza os produtos na página
 * 
 * FUNÇÃO: Exibe todos os produtos disponíveis na loja
 * - Suporta imagens (se definidas) ou emojis (fallback)
 * - Exibe seletor de cores para cada produto
 * - Cria botão de adicionar ao carrinho
 */
function renderizarProdutos() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    // Carregar produtos salvos e produtos do localStorage
    const produtosSalvos = JSON.parse(localStorage.getItem('produtosSalvos') || '[]');
    const produtosLocalStorage = JSON.parse(localStorage.getItem('produtos') || '[]');
    // Combinar todos os produtos: array global + localStorage + produtos salvos
    // Evitar duplicatas baseado no ID
    const produtosMap = new Map();
    
    // Adicionar produtos do array global
    produtos.forEach(p => produtosMap.set(p.id, p));
    
    // Adicionar produtos do localStorage (podem sobrescrever os do array global)
    if (Array.isArray(produtosLocalStorage)) {
        produtosLocalStorage.forEach(p => produtosMap.set(p.id, p));
    }
    
    // Adicionar produtos salvos (têm prioridade)
    produtosSalvos.forEach(p => produtosMap.set(p.id, p));
    
    const todosProdutos = Array.from(produtosMap.values());

    grid.innerHTML = todosProdutos.map(produto => {
        // Determinar se usa imagem ou emoji
        // Suporta tanto URLs quanto data URLs (base64) de imagens enviadas
        const imagemHTML = produto.imagem 
            ? `<img src="${produto.imagem}" alt="${produto.nome}" onerror="this.parentElement.innerHTML='${produto.emoji}'">`
            : produto.emoji;
        
        // Gerar opções de cores
        const coresHTML = produto.cores && produto.cores.length > 0
            ? `
                <div class="color-selector">
                    <label style="font-size: 12px; color: #666; margin-bottom: 5px; display: block;">Cor:</label>
                    <div class="color-options">
                        ${produto.cores.map((cor, index) => `
                            <button 
                                type="button"
                                class="color-option ${produto.corSelecionada === cor.codigo ? 'selected' : ''}"
                                style="background-color: ${cor.codigo}; border: 2px solid ${produto.corSelecionada === cor.codigo ? '#667eea' : '#ddd'};"
                                onclick="selecionarCor(${produto.id}, '${cor.codigo}')"
                                title="${cor.nome}">
                            </button>
                        `).join('')}
                    </div>
                </div>
            `
            : '';
        
        // Verificar estoque
        const estoqueAtual = produto.estoque !== undefined ? produto.estoque : Infinity;
        const estoqueHTML = estoqueAtual !== Infinity 
            ? `<div class="product-stock ${estoqueAtual === 0 ? 'out-of-stock' : estoqueAtual <= 5 ? 'low-stock' : ''}">
                ${estoqueAtual === 0 ? '❌ Fora de Estoque' : estoqueAtual <= 5 ? `⚠️ Últimas ${estoqueAtual} unidades` : `✅ ${estoqueAtual} em estoque`}
               </div>`
            : '';
        
        const botaoHTML = estoqueAtual === 0
            ? '<button class="btn-add-cart" disabled style="opacity: 0.5; cursor: not-allowed;">Fora de Estoque</button>'
            : `<button class="btn-add-cart" onclick="adicionarAoCarrinho(${produto.id})">Adicionar ao Carrinho</button>`;
        
        return `
            <div class="product-card">
                <div class="product-image">${imagemHTML}</div>
                <div class="product-info">
                    <div class="product-name">${produto.nome}</div>
                    <div class="product-description">${produto.descricao}</div>
                    ${coresHTML}
                    ${estoqueHTML}
                    <div class="product-price">R$ ${produto.preco.toFixed(2).replace('.', ',')}</div>
                    ${botaoHTML}
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Seleciona uma cor para o produto
 * @param {number} produtoId - ID do produto
 * @param {string} corCodigo - Código hexadecimal da cor
 * @global
 */
window.selecionarCor = function(produtoId, corCodigo) {
    // Buscar produto em ambos os arrays
    const produtosSalvos = JSON.parse(localStorage.getItem('produtosSalvos') || '[]');
    const todosProdutos = [...produtos, ...produtosSalvos];
    const produto = todosProdutos.find(p => p.id === produtoId);
    
    if (produto) {
        produto.corSelecionada = corCodigo;
        
        // Atualizar no array correto
        const indexSalvos = produtosSalvos.findIndex(p => p.id === produtoId);
        if (indexSalvos !== -1) {
            produtosSalvos[indexSalvos].corSelecionada = corCodigo;
            localStorage.setItem('produtosSalvos', JSON.stringify(produtosSalvos));
        } else {
            const indexOriginais = produtos.findIndex(p => p.id === produtoId);
            if (indexOriginais !== -1) {
                produtos[indexOriginais].corSelecionada = corCodigo;
                // Salvar produtos originais no localStorage para persistir a seleção
                localStorage.setItem('produtos', JSON.stringify(produtos));
            }
        }
        
        // Re-renderizar todos os produtos
        renderizarProdutos();
    }
}

/**
 * Adiciona um produto ao carrinho
 * 
 * FUNÇÃO: Adiciona produto ao carrinho com a cor selecionada
 * - Verifica se o produto já está no carrinho
 * - Se já existe, aumenta a quantidade
 * - Se não existe, adiciona novo item com cor selecionada
 * 
 * @param {number} produtoId - ID do produto
 * @global
 */
window.adicionarAoCarrinho = function(produtoId) {
    const produtosSalvos = JSON.parse(localStorage.getItem('produtosSalvos') || '[]');
    const todosProdutos = [...produtos, ...produtosSalvos];
    const produto = todosProdutos.find(p => p.id === produtoId);
    
    if (!produto) return;
    
    // Verificar estoque
    const estoqueAtual = produto.estoque !== undefined ? produto.estoque : Infinity;
    if (estoqueAtual <= 0) {
        alert(`Desculpe, ${produto.nome} está fora de estoque!`);
        return;
    }
    
    // Buscar cor selecionada
    const corSelecionada = produto.corSelecionada || '#000000';
    const corNome = produto.cores?.find(c => c.codigo === corSelecionada)?.nome || 'Padrão';
    
    // Verificar se já existe no carrinho com a mesma cor
    const itemExistente = carrinho.find(item => 
        item.id === produtoId && item.cor === corSelecionada
    );

    const quantidadeDesejada = itemExistente ? itemExistente.quantidade + 1 : 1;
    
    // Verificar se quantidade desejada excede estoque
    if (quantidadeDesejada > estoqueAtual) {
        alert(`Estoque insuficiente! Disponível: ${estoqueAtual} unidade(s)`);
        return;
    }

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            quantidade: 1,
            cor: corSelecionada,
            corNome: corNome
        });
    }

    salvarCarrinho();
    atualizarBadgeCarrinho();
    alert(`${produto.nome} (${corNome}) adicionado ao carrinho!`);
}

/**
 * Salva o carrinho no localStorage
 * 
 * FUNÇÃO: Persiste o estado atual do carrinho
 * - Converte array do carrinho para JSON
 * - Salva no localStorage com chave 'carrinho'
 * - Mantém dados mesmo após fechar o navegador
 */
function salvarCarrinho() {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

/**
 * Atualiza o badge do carrinho com a quantidade de itens
 * 
 * FUNÇÃO: Atualiza o contador visual do carrinho
 * - Calcula total de itens (soma todas as quantidades)
 * - Atualiza o badge no header da loja
 * - Exibe "0" se o carrinho estiver vazio
 */
function atualizarBadgeCarrinho() {
    const totalItens = carrinho.reduce((sum, item) => sum + item.quantidade, 0);
    const badge = document.getElementById('cartBadge');
    if (badge) {
        badge.textContent = totalItens;
    }
}

/**
 * Abre o modal do carrinho
 * 
 * FUNÇÃO: Exibe o modal com itens do carrinho
 * - Renderiza itens do carrinho
 * - Calcula e exibe total
 * - Adiciona classe 'active' ao modal para exibi-lo
 * 
 * @global
 */
window.abrirCarrinho = function() {
    renderizarCarrinho();
    const modal = document.getElementById('cartModal');
    if (modal) {
        modal.classList.add('active');
    }
}

/**
 * Fecha o modal do carrinho
 * 
 * FUNÇÃO: Oculta o modal do carrinho
 * - Remove classe 'active' do modal
 * - Modal fica invisível mas permanece no DOM
 * 
 * @global
 */
window.fecharCarrinho = function() {
    const modal = document.getElementById('cartModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

/**
 * Renderiza os itens do carrinho no modal
 * 
 * FUNÇÃO: Exibe todos os itens do carrinho com detalhes
 * - Lista todos os produtos no carrinho
 * - Mostra nome, cor, quantidade e subtotal de cada item
 * - Calcula e exibe total geral
 * - Exibe mensagem se carrinho estiver vazio
 * - Cria botões de remoção para cada item
 */
function renderizarCarrinho() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (!cartItems || !cartTotal) return;

    if (carrinho.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Seu carrinho está vazio</div>';
        cartTotal.textContent = 'R$ 0,00';
        return;
    }

    let total = 0;
    cartItems.innerHTML = carrinho.map((item, index) => {
        const subtotal = item.preco * item.quantidade;
        total += subtotal;
        const corDisplay = item.corNome ? ` (${item.corNome})` : '';
        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.nome}${corDisplay} x${item.quantidade}</div>
                    <div class="cart-item-price">R$ ${subtotal.toFixed(2).replace('.', ',')}</div>
                </div>
                <button class="remove-item" onclick="removerDoCarrinho(${index})">Remover</button>
            </div>
        `;
    }).join('');

    cartTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

/**
 * Remove um item do carrinho
 * 
 * FUNÇÃO: Remove item específico do carrinho pelo índice
 * - Usa índice ao invés de ID para permitir múltiplos itens do mesmo produto com cores diferentes
 * 
 * @param {number} index - Índice do item no array do carrinho
 * @global
 */
window.removerDoCarrinho = function(index) {
    carrinho.splice(index, 1);
    salvarCarrinho();
    atualizarBadgeCarrinho();
    renderizarCarrinho();
}

/**
 * Finaliza a compra e salva no histórico
 * 
 * FUNÇÃO: Processa a finalização da compra
 * - Valida se o carrinho não está vazio
 * - Calcula total da compra
 * - Salva compra no histórico com dados do usuário
 * - Limpa o carrinho após sucesso
 * - Atualiza badge do carrinho
 * 
 * DADOS SALVOS NA COMPRA:
 * - ID único da compra
 * - Dados do usuário (ID, nome, e-mail)
 * - Lista de itens comprados (com cores)
 * - Valor total
 * - Data e hora da compra
 * 
 * @global
 */
window.finalizarCompra = function() {
    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }

    const total = carrinho.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
    
    // Verificar estoque antes de finalizar
    const produtosSalvos = JSON.parse(localStorage.getItem('produtosSalvos') || '[]');
    const produtosLocalStorage = JSON.parse(localStorage.getItem('produtos') || '[]');
    // Combinar produtos do array global com os do localStorage
    // Produtos do array global têm prioridade se não estiverem no localStorage
    const produtosOriginais = produtosLocalStorage.length > 0 ? produtosLocalStorage : produtos;
    const todosProdutos = [...produtosOriginais, ...produtosSalvos];
    
    let estoqueInsuficiente = false;
    let produtosSemEstoque = [];
    
    for (const item of carrinho) {
        const produto = todosProdutos.find(p => p.id === item.id);
        if (produto) {
            // Se estoque não está definido, considerar infinito (sem controle de estoque)
            const estoqueAtual = produto.estoque !== undefined ? produto.estoque : Infinity;
            if (estoqueAtual !== Infinity && estoqueAtual < item.quantidade) {
                estoqueInsuficiente = true;
                produtosSemEstoque.push({
                    nome: item.nome,
                    quantidade: item.quantidade,
                    estoque: estoqueAtual
                });
            }
        }
    }
    
    if (estoqueInsuficiente) {
        let mensagem = 'Estoque insuficiente para os seguintes produtos:\n\n';
        produtosSemEstoque.forEach(p => {
            mensagem += `• ${p.nome}: Solicitado ${p.quantidade}, Disponível ${p.estoque}\n`;
        });
        mensagem += '\nPor favor, ajuste as quantidades no carrinho.';
        alert(mensagem);
        return;
    }
    
    if (confirm(`Confirmar compra no valor de R$ ${total.toFixed(2).replace('.', ',')}?`)) {
        // Obter usuário logado
        const usuarioLogado = JSON.parse(sessionStorage.getItem('usuarioLogado') || 'null');
        
        // Diminuir estoque
        for (const item of carrinho) {
            const indexSalvos = produtosSalvos.findIndex(p => p.id === item.id);
            if (indexSalvos !== -1) {
                // Produto está em produtosSalvos
                if (produtosSalvos[indexSalvos].estoque !== undefined && produtosSalvos[indexSalvos].estoque !== Infinity) {
                    produtosSalvos[indexSalvos].estoque = (produtosSalvos[indexSalvos].estoque || 0) - item.quantidade;
                }
            } else {
                // Buscar no array de produtos originais
                const indexOriginais = produtosOriginais.findIndex(p => p.id === item.id);
                if (indexOriginais !== -1) {
                    // Atualizar estoque do produto original
                    if (produtosOriginais[indexOriginais].estoque === undefined) {
                        produtosOriginais[indexOriginais].estoque = Infinity;
                    }
                    if (produtosOriginais[indexOriginais].estoque !== Infinity) {
                        produtosOriginais[indexOriginais].estoque -= item.quantidade;
                    }
                    // Salvar produtos originais atualizados no localStorage
                    localStorage.setItem('produtos', JSON.stringify(produtosOriginais));
                }
            }
        }
        
        // Salvar produtos salvos atualizados
        localStorage.setItem('produtosSalvos', JSON.stringify(produtosSalvos));
        
        if (usuarioLogado) {
            // Salvar compra no histórico
            const compras = JSON.parse(localStorage.getItem('compras') || '[]');
            const novaCompra = {
                id: Date.now(),
                usuarioId: usuarioLogado.id,
                usuarioEmail: usuarioLogado.email,
                usuarioNome: usuarioLogado.nome,
                itens: carrinho.map(item => ({
                    id: item.id,
                    nome: item.nome,
                    preco: item.preco,
                    quantidade: item.quantidade,
                    cor: item.cor,
                    corNome: item.corNome
                })),
                total: total,
                dataCompra: new Date().toISOString()
            };
            
            compras.push(novaCompra);
            localStorage.setItem('compras', JSON.stringify(compras));
        }
        
        // Verificar notificações de estoque baixo
        verificarNotificacoesEstoque();
        
        alert('Compra realizada com sucesso! Obrigado pela preferência!');
        carrinho = [];
        salvarCarrinho();
        atualizarBadgeCarrinho();
        fecharCarrinho();
        
        // Recarregar produtos para atualizar disponibilidade
        renderizarProdutos();
    }
}

/**
 * Verifica e salva notificações de estoque baixo
 * 
 * FUNÇÃO: Salva notificações quando estoque fica baixo após compras
 * - Verifica estoque de todos os produtos
 * - Cria notificações para produtos com estoque baixo
 * - Salva no localStorage para consulta do admin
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
 * Faz logout do usuário
 * 
 * FUNÇÃO: Encerra a sessão do usuário
 * - Solicita confirmação antes de sair
 * - Remove dados da sessão
 * - Redireciona para página de login
 * 
 * @global
 */
window.fazerLogout = function() {
    if (confirm('Deseja realmente sair?')) {
        sessionStorage.removeItem('usuarioLogado');
        window.location.href = 'login.html';
    }
}

/**
 * Configura o evento de fechar modal ao clicar fora
 * 
 * FUNÇÃO: Adiciona funcionalidade de fechar modal clicando no fundo
 * - Detecta cliques no overlay do modal
 * - Fecha o modal se clicar fora do conteúdo
 * - Melhora a experiência do usuário
 */
function configurarModalCarrinho() {
    const modal = document.getElementById('cartModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                fecharCarrinho();
            }
        });
    }
}

/**
 * Atualiza badge de mensagens não lidas
 */
function atualizarBadgeMensagens() {
    const usuarioLogado = JSON.parse(sessionStorage.getItem('usuarioLogado') || 'null');
    if (!usuarioLogado) return;
    
    const mensagens = JSON.parse(localStorage.getItem('mensagens') || '[]');
    const conversa = mensagens.find(c => c.usuarioId === usuarioLogado.id);
    
    const chatBadge = document.getElementById('chatBadge');
    if (chatBadge) {
        const naoLidas = conversa ? (conversa.naoLidasCliente || 0) : 0;
        if (naoLidas > 0) {
            chatBadge.textContent = naoLidas > 99 ? '99+' : naoLidas;
            chatBadge.style.display = 'flex';
        } else {
            chatBadge.style.display = 'none';
        }
    }
}

/**
 * INICIALIZAÇÃO DO SISTEMA
 * 
 * FUNÇÃO: Inicializa a loja quando a página carrega
 * - Verifica autenticação do usuário
 * - Renderiza produtos na tela (carrega dinamicamente do localStorage)
 * - Configura funcionalidades do carrinho
 * - Atualiza badge de mensagens
 */
document.addEventListener('DOMContentLoaded', function() {
    if (verificarAutenticacao()) {
        renderizarProdutos();
        atualizarBadgeCarrinho();
        atualizarBadgeMensagens();
        configurarModalCarrinho();
        
        // Atualizar badge de mensagens a cada 5 segundos
        setInterval(atualizarBadgeMensagens, 5000);
    }
});

