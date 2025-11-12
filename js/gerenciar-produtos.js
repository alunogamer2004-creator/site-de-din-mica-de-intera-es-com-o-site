/* ============================================
   LÓGICA DE GERENCIAMENTO DE PRODUTOS
   ============================================
   
   ARQUIVO: js/gerenciar-produtos.js
   FUNÇÃO: Gerencia produtos (adicionar, editar, remover)
   
   RESPONSABILIDADES:
   - Verificar autenticação administrativa
   - Adicionar novos produtos com imagens e cores
   - Editar produtos existentes
   - Remover produtos
   - Gerenciar estoque de produtos
   
   DEPENDÊNCIAS:
   - sessionStorage.getItem('adminLogado') - Autenticação
   - localStorage.getItem('produtosSalvos') - Produtos adicionados
   - localStorage.getItem('produtos') - Produtos originais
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
 * Visualiza a loja como os clientes a veem
 * 
 * FUNÇÃO: Abre a loja em uma nova aba para visualização
 * - Cria uma sessão temporária de usuário para visualização
 * - Abre a loja em nova aba
 * - Permite ao admin ver como os produtos aparecem para clientes
 * @global
 */
window.visualizarLoja = function() {
    // Criar uma sessão temporária de visualização
    // Isso permite que o admin veja a loja sem precisar fazer login como usuário
    const usuarioVisualizacao = {
        id: 'admin-preview',
        nome: 'Admin (Visualização)',
        email: 'admin@preview.com',
        firstName: 'Admin',
        lastName: '(Visualização)'
    };
    
    // Salvar temporariamente no sessionStorage
    sessionStorage.setItem('usuarioLogado', JSON.stringify(usuarioVisualizacao));
    sessionStorage.setItem('adminPreviewMode', 'true');
    
    // Abrir loja em nova aba
    window.open('loja.html', '_blank');
    
    // Mostrar mensagem informativa
    setTimeout(() => {
        alert('💡 Dica: A loja foi aberta em uma nova aba.\n\nVocê está visualizando como um cliente veria a loja.\n\nPara testar compras, você precisará fazer login como um usuário normal.');
    }, 500);
}

/**
 * Inicializa o formulário de adicionar produtos
 */
function inicializarGerenciamentoProdutos() {
    const addProductForm = document.getElementById('addProductForm');
    
    if (!addProductForm) return;
    
    // Adicionar primeira cor por padrão
    adicionarCampoCor();
    
    addProductForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        await adicionarProduto();
    });
    
    // Carregar lista de produtos
    carregarListaProdutos();
}

/**
 * Adiciona um campo de cor ao formulário
 * @global
 */
window.adicionarCampoCor = function() {
    const container = document.getElementById('colorsContainer');
    if (!container) return;
    
    const colorField = document.createElement('div');
    colorField.className = 'color-field';
    colorField.innerHTML = `
        <input type="text" placeholder="Nome da cor (ex: Preto)" class="color-name" required>
        <input type="color" class="color-picker" value="#000000">
        <button type="button" class="btn-remove-color" onclick="this.parentElement.remove()">🗑️</button>
    `;
    
    container.appendChild(colorField);
}

/**
 * Mostra a opção selecionada de imagem (URL ou Upload)
 * @param {string} opcao - 'url' ou 'upload'
 * @global
 */
window.mostrarOpcaoImagem = function(opcao) {
    // Atualizar botões de tab
    document.querySelectorAll('.tab-button').forEach((btn, index) => {
        if (opcao === 'url' && index === 0) {
            btn.classList.add('active');
        } else if (opcao === 'upload' && index === 1) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Mostrar/ocultar conteúdo
    const urlOption = document.getElementById('imageUrlOption');
    const uploadOption = document.getElementById('imageUploadOption');
    
    if (urlOption && uploadOption) {
        urlOption.classList.toggle('active', opcao === 'url');
        uploadOption.classList.toggle('active', opcao === 'upload');
    }
    
    // Limpar campos ao trocar de opção
    if (opcao === 'url') {
        const uploadInput = document.getElementById('productImageUpload');
        if (uploadInput) uploadInput.value = '';
        removerPreviewImagem();
    } else {
        const urlInput = document.getElementById('productImage');
        if (urlInput) urlInput.value = '';
    }
}

/**
 * Remove o preview da imagem
 * @global
 */
window.removerPreviewImagem = function() {
    const preview = document.getElementById('imagePreview');
    const uploadInput = document.getElementById('productImageUpload');
    if (preview) preview.style.display = 'none';
    if (uploadInput) uploadInput.value = '';
    const previewImg = document.getElementById('previewImg');
    if (previewImg) previewImg.src = '';
}

/**
 * Processa o upload de imagem e converte para base64
 * @param {File} file - Arquivo de imagem selecionado
 * @returns {Promise<string>} Promise que resolve com a data URL da imagem
 */
function processarUploadImagem(file) {
    return new Promise((resolve, reject) => {
        if (!file) {
            resolve('');
            return;
        }
        
        // Validar tipo de arquivo
        if (!file.type.startsWith('image/')) {
            alert('Por favor, selecione um arquivo de imagem válido!');
            reject(new Error('Tipo de arquivo inválido'));
            return;
        }
        
        // Validar tamanho (máximo 2MB)
        const maxSize = 2 * 1024 * 1024; // 2MB
        if (file.size > maxSize) {
            alert('A imagem é muito grande! Tamanho máximo: 2MB');
            reject(new Error('Arquivo muito grande'));
            return;
        }
        
        // Ler arquivo e converter para base64
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const dataURL = e.target.result;
            resolve(dataURL);
        };
        
        reader.onerror = function() {
            alert('Erro ao processar a imagem. Tente novamente.');
            reject(new Error('Erro ao ler arquivo'));
        };
        
        reader.readAsDataURL(file);
    });
}

/**
 * Configura o preview da imagem ao selecionar arquivo
 */
function configurarPreviewImagem() {
    const uploadInput = document.getElementById('productImageUpload');
    if (!uploadInput) return;
    
    uploadInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) {
            removerPreviewImagem();
            return;
        }
        
        // Validar tipo
        if (!file.type.startsWith('image/')) {
            alert('Por favor, selecione um arquivo de imagem válido!');
            uploadInput.value = '';
            return;
        }
        
        // Validar tamanho (máximo 2MB)
        const maxSize = 2 * 1024 * 1024; // 2MB
        if (file.size > maxSize) {
            alert('A imagem é muito grande! Tamanho máximo: 2MB');
            uploadInput.value = '';
            return;
        }
        
        // Mostrar preview
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('imagePreview');
            const previewImg = document.getElementById('previewImg');
            if (preview && previewImg) {
                previewImg.src = e.target.result;
                preview.style.display = 'block';
            }
        };
        reader.readAsDataURL(file);
    });
}

/**
 * Adiciona um novo produto
 * 
 * FUNÇÃO: Valida e salva novo produto no sistema
 * - Coleta dados do formulário
 * - Processa imagem (URL ou upload)
 * - Valida dados
 * - Salva produto no localStorage
 */
async function adicionarProduto() {
    const nome = document.getElementById('productName').value.trim();
    const descricao = document.getElementById('productDescription').value.trim();
    const preco = parseFloat(document.getElementById('productPrice').value);
    const emoji = document.getElementById('productEmoji').value.trim();
    
    // Determinar qual opção de imagem está ativa
    const urlOption = document.getElementById('imageUrlOption');
    const uploadOption = document.getElementById('imageUploadOption');
    let imagem = '';
    
    if (urlOption && urlOption.classList.contains('active')) {
        // Usar URL
        imagem = document.getElementById('productImage').value.trim();
    } else if (uploadOption && uploadOption.classList.contains('active')) {
        // Processar upload
        const uploadInput = document.getElementById('productImageUpload');
        const file = uploadInput.files[0];
        
        if (file) {
            try {
                imagem = await processarUploadImagem(file);
            } catch (error) {
                console.error('Erro ao processar upload:', error);
                return; // Não adicionar produto se upload falhar
            }
        }
    }
    
    // Validações
    if (!nome || !descricao || !preco || !emoji) {
        alert('Por favor, preencha todos os campos obrigatórios!');
        return;
    }
    
    if (preco <= 0) {
        alert('O preço deve ser maior que zero!');
        return;
    }
    
    // Coletar cores
    const cores = [];
    const colorFields = document.querySelectorAll('.color-field');
    
    colorFields.forEach(field => {
        const nomeCor = field.querySelector('.color-name').value.trim();
        const codigoCor = field.querySelector('.color-picker').value;
        
        if (nomeCor) {
            cores.push({
                nome: nomeCor,
                codigo: codigoCor
            });
        }
    });
    
    // Obter estoque
    const estoque = parseInt(document.getElementById('productStock').value) || 0;
    const estoqueMinimo = parseInt(document.getElementById('productMinStock').value) || 5;
    
    // Criar novo produto
    const novoProduto = {
        id: Date.now(), // ID único baseado em timestamp
        nome: nome,
        descricao: descricao,
        preco: preco,
        emoji: emoji,
        imagem: imagem || '',
        estoque: estoque,
        estoqueMinimo: estoqueMinimo,
        cores: cores.length > 0 ? cores : [{ nome: 'Padrão', codigo: '#000000' }],
        corSelecionada: cores.length > 0 ? cores[0].codigo : '#000000'
    };
    
    // Salvar produto
    const produtosSalvos = JSON.parse(localStorage.getItem('produtosSalvos') || '[]');
    produtosSalvos.push(novoProduto);
    localStorage.setItem('produtosSalvos', JSON.stringify(produtosSalvos));
    
    alert('Produto adicionado com sucesso!');
    
    // Limpar formulário
    document.getElementById('addProductForm').reset();
    document.getElementById('colorsContainer').innerHTML = '';
    removerPreviewImagem();
    adicionarCampoCor();
    
    // Resetar para tab de URL
    const urlOptionReset = document.getElementById('imageUrlOption');
    const uploadOptionReset = document.getElementById('imageUploadOption');
    if (urlOptionReset && uploadOptionReset) {
        urlOptionReset.classList.add('active');
        uploadOptionReset.classList.remove('active');
    }
    document.querySelectorAll('.tab-button').forEach((btn, index) => {
        btn.classList.toggle('active', index === 0);
    });
    
    // Recarregar lista
    carregarListaProdutos();
}

// Variável global para ordenação
let ordenacaoAtual = { coluna: null, direcao: 'asc' };
let produtosFiltrados = [];

/**
 * Carrega e exibe a lista de produtos em formato de tabela Excel
 * 
 * FUNÇÃO: Exibe todos os produtos em formato de tabela estilo Excel
 * - Cria tabela HTML com colunas organizadas
 * - Permite ordenação por colunas
 * - Exibe informações completas do produto
 * - Botões para editar e remover
 */
function carregarListaProdutos() {
    const produtosSalvos = JSON.parse(localStorage.getItem('produtosSalvos') || '[]');
    const produtosOriginais = JSON.parse(localStorage.getItem('produtos') || '[]');
    const todosProdutos = [...produtosOriginais, ...produtosSalvos];
    const tbody = document.getElementById('productsTableBody');
    
    if (!tbody) return;
    
    if (todosProdutos.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="10" style="text-align: center; padding: 30px; color: #999;">
                    Nenhum produto cadastrado ainda.
                </td>
            </tr>
        `;
        produtosFiltrados = [];
        return;
    }
    
    // Aplicar filtro de busca se houver
    const termoBusca = document.getElementById('searchProducts')?.value.toLowerCase() || '';
    produtosFiltrados = todosProdutos.filter(produto => {
        if (!termoBusca) return true;
        return produto.nome.toLowerCase().includes(termoBusca) ||
               produto.descricao.toLowerCase().includes(termoBusca) ||
               produto.emoji.includes(termoBusca);
    });
    
    // Aplicar ordenação se houver
    if (ordenacaoAtual.coluna) {
        produtosFiltrados.sort((a, b) => {
            let valorA = a[ordenacaoAtual.coluna];
            let valorB = b[ordenacaoAtual.coluna];
            
            // Tratamento especial para diferentes tipos
            if (ordenacaoAtual.coluna === 'preco' || ordenacaoAtual.coluna === 'estoque' || ordenacaoAtual.coluna === 'estoqueMinimo') {
                valorA = valorA !== undefined ? valorA : 0;
                valorB = valorB !== undefined ? valorB : 0;
            } else if (typeof valorA === 'string') {
                valorA = valorA.toLowerCase();
                valorB = valorB.toLowerCase();
            }
            
            if (ordenacaoAtual.direcao === 'asc') {
                return valorA > valorB ? 1 : valorA < valorB ? -1 : 0;
            } else {
                return valorA < valorB ? 1 : valorA > valorB ? -1 : 0;
            }
        });
    }
    
    tbody.innerHTML = produtosFiltrados.map((produto, index) => {
        const coresList = produto.cores?.map(c => c.nome).join(', ') || 'Nenhuma';
        const coresHTML = produto.cores && produto.cores.length > 0
            ? produto.cores.map(c => `<span class="color-badge" style="background-color: ${c.codigo}; color: ${getContrastColor(c.codigo)}; padding: 2px 6px; border-radius: 3px; font-size: 11px; margin-right: 3px;">${c.nome}</span>`).join('')
            : '<span style="color: #999;">-</span>';
        
        const estoque = produto.estoque !== undefined ? produto.estoque : 0;
        const estoqueMinimo = produto.estoqueMinimo !== undefined ? produto.estoqueMinimo : 5;
        const statusEstoque = estoque === 0 ? 'ESGOTADO' : estoque <= estoqueMinimo ? 'BAIXO' : 'OK';
        const statusClass = estoque === 0 ? 'status-out' : estoque <= estoqueMinimo ? 'status-low' : 'status-ok';
        const descricaoTruncada = produto.descricao.length > 50 
            ? produto.descricao.substring(0, 50) + '...' 
            : produto.descricao;
        
        return `
            <tr>
                <td class="cell-id">${produto.id}</td>
                <td class="cell-emoji">${produto.emoji || '-'}</td>
                <td class="cell-nome">${produto.nome}</td>
                <td class="cell-descricao" title="${produto.descricao}">${descricaoTruncada}</td>
                <td class="cell-preco">R$ ${produto.preco.toFixed(2).replace('.', ',')}</td>
                <td class="cell-estoque ${estoque === 0 ? 'cell-out' : estoque <= estoqueMinimo ? 'cell-low' : ''}">${estoque}</td>
                <td class="cell-estoque-min">${estoqueMinimo}</td>
                <td class="cell-cores">${coresHTML}</td>
                <td class="cell-status">
                    <span class="status-badge ${statusClass}">${statusEstoque}</span>
                </td>
                <td class="cell-acoes">
                    <button class="btn-table-edit" onclick="abrirModalEdicao(${produto.id})" title="Editar">✏️</button>
                    <button class="btn-table-delete" onclick="removerProduto(${produto.id})" title="Remover">🗑️</button>
                </td>
            </tr>
        `;
    }).join('');
    
    // Atualizar ícones de ordenação
    atualizarIconesOrdenacao();
}

/**
 * Calcula cor de contraste para texto sobre fundo colorido
 * @param {string} hexColor - Cor em hexadecimal
 * @returns {string} 'white' ou 'black'
 */
function getContrastColor(hexColor) {
    // Remove # se presente
    hexColor = hexColor.replace('#', '');
    
    // Converte para RGB
    const r = parseInt(hexColor.substr(0, 2), 16);
    const g = parseInt(hexColor.substr(2, 2), 16);
    const b = parseInt(hexColor.substr(4, 2), 16);
    
    // Calcula luminosidade
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    
    return luminance > 0.5 ? 'black' : 'white';
}

/**
 * Ordena a tabela por coluna
 * @param {string} coluna - Nome da coluna para ordenar
 * @global
 */
window.ordenarTabela = function(coluna) {
    if (ordenacaoAtual.coluna === coluna) {
        // Inverter direção se clicar na mesma coluna
        ordenacaoAtual.direcao = ordenacaoAtual.direcao === 'asc' ? 'desc' : 'asc';
    } else {
        // Nova coluna, ordenar ascendente
        ordenacaoAtual.coluna = coluna;
        ordenacaoAtual.direcao = 'asc';
    }
    
    carregarListaProdutos();
}

/**
 * Atualiza os ícones de ordenação na tabela
 */
function atualizarIconesOrdenacao() {
    // Resetar todos os ícones
    document.querySelectorAll('.sort-icon').forEach(icon => {
        icon.textContent = '⇅';
        icon.style.color = '#999';
    });
    
    // Atualizar ícone da coluna atual
    if (ordenacaoAtual.coluna) {
        const icon = document.getElementById(`sort-${ordenacaoAtual.coluna}`);
        if (icon) {
            icon.textContent = ordenacaoAtual.direcao === 'asc' ? '↑' : '↓';
            icon.style.color = '#667eea';
        }
    }
}

/**
 * Exporta dados da tabela para formato CSV (compatível com Excel)
 * @global
 */
window.exportarParaExcel = function() {
    if (produtosFiltrados.length === 0) {
        alert('Não há produtos para exportar!');
        return;
    }
    
    // Criar cabeçalho CSV
    let csv = 'ID,Ícone,Nome,Descrição,Preço,Estoque,Estoque Mínimo,Cores,Status\n';
    
    // Adicionar dados
    produtosFiltrados.forEach(produto => {
        const coresList = produto.cores?.map(c => c.nome).join('; ') || 'Nenhuma';
        const estoque = produto.estoque !== undefined ? produto.estoque : 0;
        const estoqueMinimo = produto.estoqueMinimo !== undefined ? produto.estoqueMinimo : 5;
        const statusEstoque = estoque === 0 ? 'ESGOTADO' : estoque <= estoqueMinimo ? 'BAIXO' : 'OK';
        
        // Escapar vírgulas e aspas na descrição
        const descricao = produto.descricao.replace(/"/g, '""');
        
        csv += `${produto.id},"${produto.emoji || ''}","${produto.nome}","${descricao}",${produto.preco},${estoque},${estoqueMinimo},"${coresList}","${statusEstoque}"\n`;
    });
    
    // Criar blob e fazer download
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `produtos_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    alert('Arquivo CSV exportado com sucesso!');
}

/**
 * Importa produtos de um arquivo CSV/Excel
 * @param {Event} event - Evento do input de arquivo
 * @global
 */
window.importarDoExcel = function(event) {
    const file = event.target.files[0];
    
    if (!file) {
        return;
    }
    
    // Validar tipo de arquivo
    const fileName = file.name.toLowerCase();
    if (!fileName.endsWith('.csv') && !fileName.endsWith('.xlsx') && !fileName.endsWith('.xls')) {
        alert('Por favor, selecione um arquivo CSV ou Excel (.csv, .xlsx, .xls)');
        event.target.value = ''; // Limpar input
        return;
    }
    
    // Para arquivos Excel, informar que precisa ser CSV
    if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
        if (!confirm('Arquivos Excel (.xlsx, .xls) precisam ser convertidos para CSV primeiro.\n\nDeseja continuar? (O arquivo será tratado como CSV)')) {
            event.target.value = '';
            return;
        }
    }
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const text = e.target.result;
            const linhas = text.split('\n').filter(linha => linha.trim() !== '');
            
            if (linhas.length < 2) {
                alert('O arquivo está vazio ou não contém dados válidos!');
                event.target.value = '';
                return;
            }
            
            // Processar cabeçalho (primeira linha)
            const cabecalho = parseCSVLine(linhas[0]);
            const indices = {
                id: cabecalho.findIndex(h => h.toLowerCase().includes('id')),
                emoji: cabecalho.findIndex(h => h.toLowerCase().includes('ícone') || h.toLowerCase().includes('emoji')),
                nome: cabecalho.findIndex(h => h.toLowerCase().includes('nome')),
                descricao: cabecalho.findIndex(h => h.toLowerCase().includes('descrição') || h.toLowerCase().includes('descricao')),
                preco: cabecalho.findIndex(h => h.toLowerCase().includes('preço') || h.toLowerCase().includes('preco')),
                estoque: cabecalho.findIndex(h => h.toLowerCase().includes('estoque') && !h.toLowerCase().includes('mínimo')),
                estoqueMinimo: cabecalho.findIndex(h => h.toLowerCase().includes('estoque mínimo') || h.toLowerCase().includes('estoque minimo') || h.toLowerCase().includes('est. mín')),
                cores: cabecalho.findIndex(h => h.toLowerCase().includes('cores') || h.toLowerCase().includes('cor'))
            };
            
            // Validar campos obrigatórios
            if (indices.nome === -1 || indices.preco === -1) {
                alert('O arquivo deve conter pelo menos as colunas: Nome e Preço');
                event.target.value = '';
                return;
            }
            
            const produtosImportados = [];
            const erros = [];
            
            // Processar linhas de dados (começando da linha 1)
            for (let i = 1; i < linhas.length; i++) {
                try {
                    const valores = parseCSVLine(linhas[i]);
                    
                    if (valores.length === 0 || !valores[indices.nome] || valores[indices.nome].trim() === '') {
                        continue; // Pular linhas vazias
                    }
                    
                    // Extrair dados
                    const nome = valores[indices.nome].trim();
                    const descricao = indices.descricao !== -1 ? valores[indices.descricao].trim() : '';
                    const preco = parseFloat(valores[indices.preco].replace(/[^\d,.-]/g, '').replace(',', '.')) || 0;
                    const emoji = indices.emoji !== -1 ? valores[indices.emoji].trim() : '👔';
                    const estoque = indices.estoque !== -1 ? parseInt(valores[indices.estoque]) || 0 : 0;
                    const estoqueMinimo = indices.estoqueMinimo !== -1 ? parseInt(valores[indices.estoqueMinimo]) || 5 : 5;
                    
                    // Processar cores
                    let cores = [{ nome: 'Padrão', codigo: '#000000' }];
                    if (indices.cores !== -1 && valores[indices.cores]) {
                        const coresStr = valores[indices.cores].trim();
                        if (coresStr && coresStr !== 'Nenhuma') {
                            // Formato: "Cor1; Cor2" ou "Cor1, Cor2"
                            const coresList = coresStr.split(/[;,]/).map(c => c.trim()).filter(c => c);
                            cores = coresList.map((corNome, idx) => ({
                                nome: corNome,
                                codigo: gerarCorHex(corNome) || '#000000'
                            }));
                        }
                    }
                    
                    // Validar dados
                    if (!nome || preco <= 0) {
                        erros.push(`Linha ${i + 1}: Nome ou preço inválido`);
                        continue;
                    }
                    
                    // Criar produto
                    const novoProduto = {
                        id: indices.id !== -1 && valores[indices.id] ? parseInt(valores[indices.id]) : Date.now() + i,
                        nome: nome,
                        descricao: descricao || `Produto importado: ${nome}`,
                        preco: preco,
                        emoji: emoji || '👔',
                        imagem: '',
                        estoque: estoque,
                        estoqueMinimo: estoqueMinimo,
                        cores: cores,
                        corSelecionada: cores[0].codigo
                    };
                    
                    produtosImportados.push(novoProduto);
                } catch (error) {
                    erros.push(`Linha ${i + 1}: ${error.message}`);
                }
            }
            
            if (produtosImportados.length === 0) {
                alert('Nenhum produto válido foi encontrado no arquivo!');
                event.target.value = '';
                return;
            }
            
            // Confirmar importação
            const mensagem = `Foram encontrados ${produtosImportados.length} produto(s) válido(s).\n\n` +
                           (erros.length > 0 ? `Atenção: ${erros.length} erro(s) encontrado(s).\n\n` : '') +
                           `Deseja importar estes produtos?`;
            
            if (!confirm(mensagem)) {
                event.target.value = '';
                return;
            }
            
            // Salvar produtos
            const produtosSalvos = JSON.parse(localStorage.getItem('produtosSalvos') || '[]');
            produtosSalvos.push(...produtosImportados);
            localStorage.setItem('produtosSalvos', JSON.stringify(produtosSalvos));
            
            // Limpar input
            event.target.value = '';
            
            // Mostrar resultado
            let resultado = `✅ ${produtosImportados.length} produto(s) importado(s) com sucesso!`;
            if (erros.length > 0) {
                resultado += `\n\n⚠️ ${erros.length} erro(s) encontrado(s):\n${erros.slice(0, 5).join('\n')}`;
                if (erros.length > 5) {
                    resultado += `\n... e mais ${erros.length - 5} erro(s)`;
                }
            }
            alert(resultado);
            
            // Recarregar lista
            carregarListaProdutos();
            
        } catch (error) {
            alert('Erro ao processar arquivo: ' + error.message);
            event.target.value = '';
        }
    };
    
    reader.onerror = function() {
        alert('Erro ao ler o arquivo!');
        event.target.value = '';
    };
    
    // Ler arquivo como texto
    reader.readAsText(file, 'UTF-8');
}

/**
 * Faz parse de uma linha CSV, tratando aspas e vírgulas
 * @param {string} linha - Linha CSV
 * @returns {string[]} Array de valores
 */
function parseCSVLine(linha) {
    const valores = [];
    let valorAtual = '';
    let dentroAspas = false;
    
    for (let i = 0; i < linha.length; i++) {
        const char = linha[i];
        
        if (char === '"') {
            if (dentroAspas && linha[i + 1] === '"') {
                // Aspas duplas (escape)
                valorAtual += '"';
                i++; // Pular próximo caractere
            } else {
                // Toggle aspas
                dentroAspas = !dentroAspas;
            }
        } else if (char === ',' && !dentroAspas) {
            // Separador de campo
            valores.push(valorAtual.trim());
            valorAtual = '';
        } else {
            valorAtual += char;
        }
    }
    
    // Adicionar último valor
    valores.push(valorAtual.trim());
    
    return valores;
}

/**
 * Gera código hexadecimal de cor baseado no nome
 * @param {string} nomeCor - Nome da cor
 * @returns {string} Código hexadecimal ou null
 */
function gerarCorHex(nomeCor) {
    const coresConhecidas = {
        'preto': '#000000',
        'branco': '#FFFFFF',
        'cinza': '#808080',
        'cinza escuro': '#333333',
        'azul': '#0066CC',
        'azul marinho': '#000080',
        'azul escuro': '#000033',
        'verde': '#00AA00',
        'vermelho': '#CC0000',
        'marrom': '#8B4513',
        'bege': '#F5F5DC',
        'navy': '#000080',
        'branco': '#FFFFFF',
        'preto': '#000000'
    };
    
    const nomeLower = nomeCor.toLowerCase().trim();
    return coresConhecidas[nomeLower] || null;
}

/**
 * Remove um produto da lista
 * @param {number} produtoId - ID do produto
 * @global
 */
window.removerProduto = function(produtoId) {
    if (!confirm('Tem certeza que deseja remover este produto?')) {
        return;
    }
    
    const produtosSalvos = JSON.parse(localStorage.getItem('produtosSalvos') || '[]');
    const produtosOriginais = JSON.parse(localStorage.getItem('produtos') || '[]');
    
    // Remover de produtos salvos
    const indexSalvos = produtosSalvos.findIndex(p => p.id === produtoId);
    if (indexSalvos !== -1) {
        produtosSalvos.splice(indexSalvos, 1);
        localStorage.setItem('produtosSalvos', JSON.stringify(produtosSalvos));
    } else {
        // Remover de produtos originais
        const indexOriginais = produtosOriginais.findIndex(p => p.id === produtoId);
        if (indexOriginais !== -1) {
            produtosOriginais.splice(indexOriginais, 1);
            localStorage.setItem('produtos', JSON.stringify(produtosOriginais));
        }
    }
    
    alert('Produto removido!');
    carregarListaProdutos();
}

/**
 * Abre o modal de edição de produto
 * @param {number} produtoId - ID do produto a ser editado
 * @global
 */
window.abrirModalEdicao = function(produtoId) {
    const produtosSalvos = JSON.parse(localStorage.getItem('produtosSalvos') || '[]');
    const produtosOriginais = JSON.parse(localStorage.getItem('produtos') || '[]');
    const todosProdutos = [...produtosOriginais, ...produtosSalvos];
    
    const produto = todosProdutos.find(p => p.id === produtoId);
    if (!produto) {
        alert('Produto não encontrado!');
        return;
    }
    
    // Preencher formulário
    document.getElementById('editProductId').value = produto.id;
    document.getElementById('editProductName').value = produto.nome;
    document.getElementById('editProductDescription').value = produto.descricao;
    document.getElementById('editProductPrice').value = produto.preco;
    document.getElementById('editProductEmoji').value = produto.emoji;
    document.getElementById('editProductStock').value = produto.estoque !== undefined ? produto.estoque : 0;
    document.getElementById('editProductMinStock').value = produto.estoqueMinimo !== undefined ? produto.estoqueMinimo : 5;
    
    // Preencher cores
    const editColorsContainer = document.getElementById('editColorsContainer');
    editColorsContainer.innerHTML = '';
    
    if (produto.cores && produto.cores.length > 0) {
        produto.cores.forEach(cor => {
            adicionarCampoCorEdicao(cor.nome, cor.codigo);
        });
    } else {
        adicionarCampoCorEdicao();
    }
    
    // Mostrar modal
    document.getElementById('editProductModal').classList.add('active');
}

/**
 * Fecha o modal de edição
 * @global
 */
window.fecharModalEdicao = function() {
    document.getElementById('editProductModal').classList.remove('active');
    document.getElementById('editProductForm').reset();
    document.getElementById('editColorsContainer').innerHTML = '';
}

/**
 * Adiciona campo de cor no formulário de edição
 * @param {string} nomeCor - Nome da cor (opcional)
 * @param {string} codigoCor - Código da cor (opcional)
 * @global
 */
window.adicionarCampoCorEdicao = function(nomeCor = '', codigoCor = '#000000') {
    const container = document.getElementById('editColorsContainer');
    if (!container) return;
    
    const colorField = document.createElement('div');
    colorField.className = 'color-field';
    colorField.innerHTML = `
        <input type="text" placeholder="Nome da cor (ex: Preto)" class="color-name" value="${nomeCor}" ${nomeCor ? '' : 'required'}>
        <input type="color" class="color-picker" value="${codigoCor}">
        <button type="button" class="btn-remove-color" onclick="this.parentElement.remove()">🗑️</button>
    `;
    
    container.appendChild(colorField);
}

/**
 * Salva as alterações do produto editado
 * 
 * FUNÇÃO: Atualiza produto existente com novos dados
 * - Valida todos os campos
 * - Atualiza produto no localStorage
 * - Recarrega listas
 */
function salvarEdicaoProduto() {
    const produtoId = parseInt(document.getElementById('editProductId').value);
    const nome = document.getElementById('editProductName').value.trim();
    const descricao = document.getElementById('editProductDescription').value.trim();
    const preco = parseFloat(document.getElementById('editProductPrice').value);
    const emoji = document.getElementById('editProductEmoji').value.trim();
    const estoque = parseInt(document.getElementById('editProductStock').value) || 0;
    const estoqueMinimo = parseInt(document.getElementById('editProductMinStock').value) || 5;
    
    // Validações
    if (!nome || !descricao || !preco || !emoji) {
        alert('Por favor, preencha todos os campos obrigatórios!');
        return;
    }
    
    if (preco <= 0) {
        alert('O preço deve ser maior que zero!');
        return;
    }
    
    // Coletar cores
    const cores = [];
    const colorFields = document.querySelectorAll('#editColorsContainer .color-field');
    
    colorFields.forEach(field => {
        const nomeCor = field.querySelector('.color-name').value.trim();
        const codigoCor = field.querySelector('.color-picker').value;
        
        if (nomeCor) {
            cores.push({
                nome: nomeCor,
                codigo: codigoCor
            });
        }
    });
    
    // Buscar produto nos arrays
    const produtosSalvos = JSON.parse(localStorage.getItem('produtosSalvos') || '[]');
    const produtosOriginais = JSON.parse(localStorage.getItem('produtos') || '[]');
    
    // Atualizar produto
    let produtoAtualizado = null;
    
    // Verificar em produtos salvos
    const indexSalvos = produtosSalvos.findIndex(p => p.id === produtoId);
    if (indexSalvos !== -1) {
        produtoAtualizado = {
            ...produtosSalvos[indexSalvos],
            nome,
            descricao,
            preco,
            emoji,
            estoque,
            estoqueMinimo,
            cores: cores.length > 0 ? cores : [{ nome: 'Padrão', codigo: '#000000' }]
        };
        produtosSalvos[indexSalvos] = produtoAtualizado;
        localStorage.setItem('produtosSalvos', JSON.stringify(produtosSalvos));
    } else {
        // Verificar em produtos originais
        const indexOriginais = produtosOriginais.findIndex(p => p.id === produtoId);
        if (indexOriginais !== -1) {
            produtoAtualizado = {
                ...produtosOriginais[indexOriginais],
                nome,
                descricao,
                preco,
                emoji,
                estoque: estoque,
                estoqueMinimo: estoqueMinimo,
                cores: cores.length > 0 ? cores : [{ nome: 'Padrão', codigo: '#000000' }]
            };
            produtosOriginais[indexOriginais] = produtoAtualizado;
            localStorage.setItem('produtos', JSON.stringify(produtosOriginais));
        }
    }
    
    if (!produtoAtualizado) {
        alert('Produto não encontrado!');
        return;
    }
    
    alert('Produto atualizado com sucesso!');
    fecharModalEdicao();
    carregarListaProdutos();
}

/**
 * Configura busca de produtos
 */
function configurarBuscaProdutos() {
    const searchInput = document.getElementById('searchProducts');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            carregarListaProdutos();
        });
    }
}

/**
 * INICIALIZAÇÃO DO SISTEMA DE GERENCIAMENTO DE PRODUTOS
 * 
 * FUNÇÃO: Inicializa todas as funcionalidades de gerenciamento de produtos
 * - Verifica autenticação do administrador
 * - Inicializa formulário de adicionar produtos
 * - Configura preview de imagens
 * - Configura formulário de edição
 * - Configura busca de produtos
 */
document.addEventListener('DOMContentLoaded', function() {
    if (verificarAutenticacaoAdmin()) {
        inicializarGerenciamentoProdutos();
        configurarPreviewImagem();
        configurarBuscaProdutos();
        
        // Configurar formulário de edição
        const editForm = document.getElementById('editProductForm');
        if (editForm) {
            editForm.addEventListener('submit', function(e) {
                e.preventDefault();
                salvarEdicaoProduto();
            });
        }
    }
});

