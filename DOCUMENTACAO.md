# 📚 Documentação do Sistema - Loja de Ternos

## 📋 Índice
1. [Estrutura de Arquivos](#estrutura-de-arquivos)
2. [Funções Principais](#funções-principais)
3. [Sistema de Produtos](#sistema-de-produtos)
4. [Sistema de Autenticação](#sistema-de-autenticação)
5. [Sistema de Compras](#sistema-de-compras)
6. [Como Adicionar Produtos](#como-adicionar-produtos)
7. [Como Adicionar Imagens aos Produtos](#como-adicionar-imagens-aos-produtos)
8. [Como Alterar Cores dos Produtos](#como-alterar-cores-dos-produtos)

---

## 📁 Estrutura de Arquivos

### Arquivos HTML
- **login.html** - Página de login de usuários
- **cadastro.html** - Página de cadastro de novos usuários
- **loja.html** - Página principal da loja de ternos
- **configuracoes.html** - Configurações do usuário (editar perfil e senha)
- **admin-login.html** - Login administrativo
- **ver-cadastros.html** - Gerenciamento de cadastros (área administrativa)
- **admin-configuracoes.html** - Configurações administrativas (senha, estoque, estatísticas)
- **gerenciar-produtos.html** - Gerenciamento de produtos em formato de tabela Excel

### Arquivos CSS
- **ps4-animations.css** - Animações e efeitos visuais estilo PlayStation 4
- **css/login.css** - Estilos da página de login
- **css/cadastro.css** - Estilos da página de cadastro
- **css/loja.css** - Estilos da loja de ternos
- **css/configuracoes.css** - Estilos das configurações do usuário
- **css/ver-cadastros.css** - Estilos do gerenciamento de cadastros
- **css/admin-configuracoes.css** - Estilos das configurações administrativas

### Arquivos JavaScript
- **js/animations.js** - Animações e efeitos visuais (partículas, formas flutuantes)
- **js/login.js** - Lógica de autenticação de usuários
- **js/cadastro.js** - Lógica de cadastro de novos usuários
- **js/loja.js** - Lógica da loja (produtos, carrinho, compras, estoque)
- **js/configuracoes.js** - Lógica de edição de perfil e senha do usuário
- **js/admin-login.js** - Lógica de autenticação administrativa
- **js/ver-cadastros.js** - Lógica de gerenciamento de cadastros
- **js/admin-configuracoes.js** - Lógica de configurações administrativas (senha, estoque, estatísticas)
- **js/gerenciar-produtos.js** - Lógica de gerenciamento de produtos (adicionar, editar, remover, tabela Excel)

---

## 🔧 Funções Principais

### js/login.js
- **inicializarLogin()** - Inicializa o formulário de login e adiciona event listeners
- **processarLogin()** - Valida credenciais, autentica usuário e redireciona para a loja

### js/cadastro.js
- **inicializarCadastro()** - Inicializa o formulário de cadastro
- **processarCadastro()** - Valida dados, verifica duplicatas e salva novo usuário no localStorage

### js/loja.js
- **verificarAutenticacao()** - Verifica se o usuário está logado e detecta modo de visualização
- **adicionarBannerVisualizacao()** - Adiciona banner indicando modo de visualização administrativa
- **fecharBannerVisualizacao()** - Fecha o banner de visualização
- **carregarProdutosSalvos()** - Carrega produtos adicionados via interface administrativa
- **renderizarProdutos()** - Exibe todos os produtos na página com indicadores de estoque
- **selecionarCor()** - Seleciona cor para o produto
- **adicionarAoCarrinho()** - Adiciona produto ao carrinho com validação de estoque
- **salvarCarrinho()** - Salva o carrinho no localStorage
- **atualizarBadgeCarrinho()** - Atualiza o contador de itens no carrinho
- **abrirCarrinho()** - Abre o modal do carrinho
- **fecharCarrinho()** - Fecha o modal do carrinho
- **renderizarCarrinho()** - Exibe itens do carrinho no modal
- **removerDoCarrinho()** - Remove item do carrinho
- **finalizarCompra()** - Processa a compra, valida estoque, diminui estoque e salva no histórico
- **verificarNotificacoesEstoque()** - Verifica e salva notificações de estoque baixo

### js/configuracoes.js
- **verificarAutenticacao()** - Verifica se o usuário está logado
- **carregarDadosUsuario()** - Carrega dados do usuário nos campos do formulário
- **inicializarEdicaoPerfil()** - Inicializa formulário de edição de perfil
- **salvarAlteracoesPerfil()** - Salva alterações de nome e sobrenome
- **inicializarAlteracaoSenha()** - Inicializa formulário de alteração de senha
- **alterarSenha()** - Altera a senha do usuário

### js/admin-login.js
- **inicializarAdminLogin()** - Inicializa formulário de login administrativo
- **processarAdminLogin()** - Valida senha administrativa e cria sessão admin

### js/ver-cadastros.js
- **verificarAutenticacaoAdmin()** - Verifica se o admin está autenticado
- **fazerLogoutAdmin()** - Faz logout administrativo
- **carregarCadastros()** - Carrega e exibe todos os cadastros
- **excluirCadastro()** - Exclui um cadastro específico
- **limparTodosCadastros()** - Remove todos os cadastros

### js/admin-configuracoes.js
- **verificarAutenticacaoAdmin()** - Verifica se o administrador está autenticado
- **inicializarAlteracaoSenhaAdmin()** - Inicializa formulário de alteração de senha admin
- **alterarSenhaAdmin()** - Altera senha administrativa
- **fazerLogoutAdmin()** - Faz logout administrativo
- **carregarGerenciamentoEstoque()** - Carrega e exibe alertas de estoque baixo e lista de produtos
- **reporEstoqueRapido()** - Repõe estoque rapidamente (+10 unidades)
- **verificarNotificacoesEstoque()** - Verifica e salva notificações de estoque baixo
- **carregarEstatisticasCompras()** - Carrega e exibe estatísticas de compras por usuário

### js/gerenciar-produtos.js
- **verificarAutenticacaoAdmin()** - Verifica autenticação administrativa
- **fazerLogoutAdmin()** - Faz logout administrativo
- **visualizarLoja()** - Abre a loja em nova aba para visualização como cliente
- **inicializarGerenciamentoProdutos()** - Inicializa formulário de adicionar produtos
- **adicionarCampoCor()** - Adiciona campo de cor ao formulário
- **mostrarOpcaoImagem()** - Alterna entre opção de URL e Upload de imagem
- **removerPreviewImagem()** - Remove preview da imagem
- **processarUploadImagem()** - Processa upload e converte para base64
- **configurarPreviewImagem()** - Configura preview da imagem ao selecionar arquivo
- **adicionarProduto()** - Adiciona novo produto ao sistema
- **carregarListaProdutos()** - Carrega e exibe produtos em formato de tabela Excel
- **getContrastColor()** - Calcula cor de contraste para texto sobre fundo colorido
- **ordenarTabela()** - Ordena tabela por coluna (ascendente/descendente)
- **atualizarIconesOrdenacao()** - Atualiza ícones de ordenação na tabela
- **exportarParaExcel()** - Exporta dados da tabela para CSV (compatível com Excel)
- **importarDoExcel()** - Importa produtos de arquivo CSV/Excel
- **parseCSVLine()** - Faz parse de linha CSV tratando aspas e vírgulas
- **gerarCorHex()** - Gera código hexadecimal de cor baseado no nome
- **configurarBuscaProdutos()** - Configura campo de busca de produtos
- **removerProduto()** - Remove produto da lista
- **abrirModalEdicao()** - Abre modal de edição de produto
- **fecharModalEdicao()** - Fecha modal de edição
- **adicionarCampoCorEdicao()** - Adiciona campo de cor no formulário de edição
- **salvarEdicaoProduto()** - Salva alterações do produto editado

### js/animations.js
- **criarParticulas()** - Cria partículas animadas no fundo
- **criarFormasFlutuantes()** - Cria formas flutuantes no fundo
- **criarParticulasClique()** - Cria efeito de partículas ao clicar
- **configurarMudancaCorFundo()** - Configura mudança de cor de fundo ao clicar

---

## 🛍️ Sistema de Produtos

### Estrutura de um Produto
```javascript
{
    id: 1,                          // ID único do produto
    nome: 'Terno Clássico Preto',   // Nome do produto
    descricao: 'Descrição...',      // Descrição do produto
    preco: 899.90,                  // Preço em reais
    emoji: '👔',                    // Emoji ou ícone
    imagem: 'url-da-imagem.jpg',    // URL da imagem (opcional) ou data URL (base64)
    estoque: 10,                    // Quantidade em estoque
    estoqueMinimo: 5,               // Quantidade mínima para notificação
    cores: [                        // Cores disponíveis
        { nome: 'Preto', codigo: '#000000' },
        { nome: 'Cinza', codigo: '#808080' }
    ],
    corSelecionada: '#000000'       // Cor selecionada (padrão)
}
```

### Localização dos Produtos
- **Produtos originais:** Definidos no arquivo **js/loja.js** na constante `produtos` (linha 6)
- **Produtos adicionados:** Salvos em `localStorage.getItem('produtosSalvos')`
- **Gerenciamento:** Página dedicada **gerenciar-produtos.html** com tabela estilo Excel

---

## 🔐 Sistema de Autenticação

### Usuários Comuns
- Dados salvos em: `localStorage.getItem('usuarios')`
- Sessão em: `sessionStorage.getItem('usuarioLogado')`
- Estrutura do usuário:
```javascript
{
    id: 1234567890,
    firstName: 'João',
    lastName: 'Silva',
    email: 'joao@email.com',
    password: 'senha123',
    dataCadastro: '2024-01-15T10:30:00.000Z'
}
```

### Administrador
- Senha padrão: `admin123` (definida em js/admin-login.js)
- Sessão em: `sessionStorage.getItem('adminLogado')`
- Senha personalizada: `localStorage.getItem('adminPassword')`

---

## 💰 Sistema de Compras

### Histórico de Compras
- Localização: `localStorage.getItem('compras')`
- Estrutura de uma compra:
```javascript
{
    id: 1234567890,
    usuarioId: 1234567890,
    usuarioEmail: 'joao@email.com',
    usuarioNome: 'João Silva',
    itens: [
        {
            id: 1,
            nome: 'Terno Clássico Preto',
            preco: 899.90,
            quantidade: 2,
            cor: '#000000',           // Código hexadecimal da cor
            corNome: 'Preto'          // Nome da cor selecionada
        }
    ],
    total: 1799.80,
    dataCompra: '2024-01-15T10:30:00.000Z'
}
```

### Processo de Compra
1. **Validação de Estoque:** Sistema verifica estoque antes de adicionar ao carrinho
2. **Validação Final:** Verifica estoque novamente antes de finalizar compra
3. **Diminuição Automática:** Estoque é diminuído automaticamente após compra
4. **Notificações:** Sistema cria notificações se estoque ficar baixo após compra

---

## ➕ Como Adicionar Produtos

### Método 1: Usar a interface administrativa (Recomendado)

1. Faça login como administrador
2. Acesse "Configurações Administrativas"
3. Clique no botão "➕ Gerenciar Produtos"
4. Na página de gerenciamento, preencha o formulário:
   - Nome do produto
   - Descrição
   - Preço (R$)
   - Emoji/Ícone
   - Estoque inicial
   - Estoque mínimo
   - Imagem (URL ou Upload)
   - Cores disponíveis
5. Clique em "➕ Adicionar Produto"

### Método 2: Editar diretamente no código

1. Abra o arquivo **js/loja.js**
2. Localize a constante `produtos` (linha 6)
3. Adicione um novo objeto ao array:

```javascript
{
    id: 7,  // Use um ID único (número sequencial)
    nome: 'Terno Novo Modelo',
    descricao: 'Descrição do novo terno',
    preco: 1299.90,
    emoji: '🎩',
    imagem: 'imagens/terno-novo.jpg',  // Opcional
    estoque: 10,                       // Quantidade em estoque
    estoqueMinimo: 5,                  // Quantidade mínima
    cores: [
        { nome: 'Azul', codigo: '#0066CC' },
        { nome: 'Verde', codigo: '#00AA00' }
    ],
    corSelecionada: '#0066CC'
}
```

### Gerenciamento de Produtos em Tabela Excel

A página **gerenciar-produtos.html** exibe todos os produtos em formato de tabela estilo Excel com:

- **Colunas organizadas:** ID, Ícone, Nome, Descrição, Preço, Estoque, Estoque Mínimo, Cores, Status, Ações
- **Ordenação:** Clique nos cabeçalhos para ordenar (ID, Nome, Preço, Estoque, etc.)
- **Busca:** Campo de busca no topo para filtrar produtos
- **Exportação:** Botão para exportar dados para CSV (compatível com Excel)
- **Edição rápida:** Botões de editar e remover em cada linha
- **Visualização clara:** Status de estoque com cores (OK, BAIXO, ESGOTADO)

---

## 🖼️ Como Adicionar Imagens aos Produtos

### Método 1: Via Interface Administrativa (Recomendado)
1. Faça login como administrador
2. Acesse "Configurações Administrativas"
3. Na seção "Gerenciar Produtos", escolha uma das opções:

#### Opção A: Upload de Imagem (Recomendado)
1. Clique na aba "📤 Upload"
2. Clique em "Escolher arquivo" ou arraste uma imagem
3. Selecione uma imagem do seu computador (JPG, PNG, WebP)
4. A imagem será convertida e salva automaticamente
5. Um preview será exibido antes de adicionar o produto

**Vantagens:**
- ✅ Não precisa de servidor de imagens
- ✅ Imagem salva junto com o produto
- ✅ Funciona offline
- ✅ Tamanho máximo: 2MB

#### Opção B: URL da Imagem
1. Clique na aba "🌐 URL"
2. Cole a URL da imagem ou caminho local
3. Use uma das opções abaixo para a URL

### Método 2: Editar diretamente no código
Edite o arquivo **js/loja.js** e adicione o campo `imagem` ao produto:

#### Opção A: URLs de imagens externas
```javascript
{
    id: 1,
    nome: 'Terno Clássico Preto',
    imagem: 'https://exemplo.com/imagens/terno-preto.jpg',
    // ... outros campos
}
```

#### Opção B: Imagens locais
1. Crie uma pasta `imagens` na raiz do projeto
2. Adicione as imagens dos produtos nessa pasta
3. Referencie no código:
```javascript
{
    id: 1,
    nome: 'Terno Clássico Preto',
    imagem: 'imagens/terno-preto.jpg',
    // ... outros campos
}
```

#### Opção C: Usar apenas emojis (padrão)
Se deixar `imagem: ''` ou não especificar, o sistema usa o emoji definido no campo `emoji`.

### Formato de Imagens Recomendado
- **Formato:** JPG, PNG ou WebP
- **Tamanho:** 800x600px ou proporção similar
- **Peso (Upload):** Máximo 2MB
- **Peso (URL):** Máximo 500KB para melhor performance

### Como Funciona o Upload
1. **Seleção:** Escolha uma imagem do seu computador
2. **Validação:** Sistema verifica tipo e tamanho
3. **Conversão:** Imagem é convertida para base64 (data URL)
4. **Armazenamento:** Salva junto com os dados do produto no localStorage
5. **Exibição:** Imagem é exibida diretamente na loja

**Nota:** Imagens enviadas via upload são convertidas para base64 e podem aumentar o tamanho do localStorage. Para muitas imagens grandes, considere usar URLs externas.

---

## 🎨 Como Alterar Cores dos Produtos

### Método 1: Via Interface Administrativa (Recomendado)
1. Faça login como administrador
2. Acesse "Configurações Administrativas"
3. Na seção "Gerenciar Produtos", use o botão "+ Adicionar Cor"
4. Para cada cor:
   - Digite o nome da cor (ex: "Preto", "Azul Marinho")
   - Selecione a cor usando o seletor de cores
   - Clique em "🗑️" para remover uma cor se necessário
5. Adicione quantas cores quiser para o produto

### Método 2: Editar diretamente no código

No arquivo **js/loja.js**, modifique o array `cores` do produto:

```javascript
{
    id: 1,
    nome: 'Terno Clássico Preto',
    cores: [
        { nome: 'Preto', codigo: '#000000' },
        { nome: 'Cinza Escuro', codigo: '#333333' },
        { nome: 'Azul Marinho', codigo: '#000080' }
    ],
    corSelecionada: '#000000'  // Cor padrão (primeira do array)
}
```

### Códigos de Cores Comuns para Ternos
- **Preto:** `#000000`
- **Branco:** `#FFFFFF`
- **Cinza:** `#808080`
- **Cinza Escuro:** `#333333`
- **Azul Marinho:** `#000080`
- **Azul:** `#0066CC`
- **Azul Escuro:** `#000033`
- **Marrom:** `#8B4513`
- **Bege:** `#F5F5DC`
- **Navy:** `#000080`

### Como Funciona o Sistema de Cores
1. **Seletor Visual:** Cada produto exibe botões circulares com as cores disponíveis
2. **Seleção:** O usuário clica na cor desejada antes de adicionar ao carrinho
3. **Armazenamento:** A cor selecionada é salva junto com o produto no carrinho
4. **Exibição:** No carrinho, aparece o nome da cor ao lado do produto (ex: "Terno Clássico Preto (Azul Marinho)")
5. **Múltiplas Cores:** É possível adicionar o mesmo produto com cores diferentes ao carrinho

### Dicas
- Use nomes descritivos para as cores (ex: "Azul Marinho" ao invés de apenas "Azul")
- O código hexadecimal pode ser obtido de ferramentas como:
  - [HTML Color Codes](https://htmlcolorcodes.com/)
  - Seletor de cores do navegador (input type="color")
- A primeira cor do array será a cor padrão selecionada

---

## 📦 Sistema de Estoque

### Funcionalidades de Estoque

#### Para Administradores:
1. **Gerenciar Estoque:**
   - Acesse "Configurações Administrativas"
   - Seção "📦 Gerenciar Estoque"
   - Visualize alertas de estoque baixo
   - Veja lista completa de produtos com estoque
   - Use botão "+10" para repor estoque rapidamente
   - Clique em "Editar" para ajustar estoque manualmente

2. **Alertas Automáticos:**
   - Sistema notifica quando estoque está baixo ou zerado
   - Alertas aparecem automaticamente na página de configurações
   - Notificações são salvas no localStorage

3. **Editar Produtos:**
   - Acesse "Gerenciar Produtos"
   - Clique em "✏️ Editar" na tabela
   - Altere estoque atual e estoque mínimo
   - Salve as alterações

#### Para Clientes:
- **Indicadores Visuais:**
  - ✅ Verde: Estoque adequado
  - ⚠️ Amarelo: Últimas unidades
  - ❌ Vermelho: Fora de estoque

- **Validações:**
  - Não é possível adicionar produtos fora de estoque ao carrinho
  - Sistema valida estoque antes de finalizar compra
  - Mensagens claras sobre disponibilidade

### Estrutura de Estoque
- **estoque:** Quantidade atual disponível
- **estoqueMinimo:** Quantidade mínima para gerar notificação
- **Armazenamento:** Salvo junto com os dados do produto no localStorage

### Notificações de Estoque
- Localização: `localStorage.getItem('notificacoesEstoque')`
- Estrutura de uma notificação:
```javascript
{
    id: 1234567890,
    produtoId: 1,
    produtoNome: 'Terno Clássico Preto',
    estoque: 3,
    estoqueMinimo: 5,
    data: '2024-01-15T10:30:00.000Z',
    lida: false
}
```

---

## 📊 Tabela Excel de Produtos

### Funcionalidades da Tabela

#### Visualização:
- **Formato Excel:** Tabela com bordas, linhas alternadas e cabeçalho fixo
- **Colunas:** ID, Ícone, Nome, Descrição, Preço, Estoque, Estoque Mínimo, Cores, Status, Ações
- **Responsiva:** Scroll horizontal em telas pequenas

#### Ordenação:
- Clique nos cabeçalhos para ordenar
- Colunas ordenáveis: ID, Ícone, Nome, Preço, Estoque, Estoque Mínimo
- Ícones indicam direção: ↑ (ascendente), ↓ (descendente), ⇅ (não ordenado)
- Alterna entre ascendente e descendente ao clicar novamente

#### Busca:
- Campo de busca no topo da tabela
- Filtra por: Nome, Descrição ou Emoji
- Atualização em tempo real

#### Exportação:
- Botão "📊 Exportar" no topo
- Gera arquivo CSV compatível com Excel
- Nome do arquivo: `produtos_YYYY-MM-DD.csv`
- Inclui todos os dados dos produtos

#### Importação:
- Botão "📥 Importar" no topo
- Aceita arquivos CSV (.csv) ou Excel (.xlsx, .xls)
- **Formato esperado:** CSV com cabeçalho contendo: Nome, Preço (obrigatórios)
- **Colunas opcionais:** ID, Ícone, Descrição, Estoque, Estoque Mínimo, Cores
- **Validação automática:** Verifica dados antes de importar
- **Processamento inteligente:** Detecta colunas automaticamente pelo nome
- **Tratamento de erros:** Mostra erros encontrados durante importação
- **Confirmação:** Solicita confirmação antes de importar produtos

#### Ações:
- **✏️ Editar:** Abre modal de edição
- **🗑️ Remover:** Remove produto (com confirmação)

### Como Usar a Tabela

1. **Ordenar:** Clique no cabeçalho da coluna desejada
2. **Buscar:** Digite no campo de busca
3. **Importar:** Clique em "Importar" e selecione arquivo CSV/Excel
4. **Exportar:** Clique em "Exportar" para gerar CSV
5. **Editar:** Clique no ícone ✏️ na linha do produto
6. **Remover:** Clique no ícone 🗑️ na linha do produto

### Como Importar Produtos do Excel

#### Formato do Arquivo CSV:
O arquivo CSV deve ter um cabeçalho na primeira linha com as seguintes colunas:

**Colunas Obrigatórias:**
- `Nome` - Nome do produto
- `Preço` ou `Preco` - Preço do produto (aceita formato brasileiro: R$ 100,00 ou 100.00)

**Colunas Opcionais:**
- `ID` - ID único do produto (se não fornecido, será gerado automaticamente)
- `Ícone` ou `Emoji` - Emoji/ícone do produto (padrão: 👔)
- `Descrição` ou `Descricao` - Descrição do produto
- `Estoque` - Quantidade em estoque (padrão: 0)
- `Estoque Mínimo` ou `Estoque Minimo` ou `Est. Mín` - Estoque mínimo (padrão: 5)
- `Cores` - Cores disponíveis separadas por `;` ou `,` (ex: "Preto; Azul; Cinza")

#### Exemplo de Arquivo CSV:
```csv
Nome,Descrição,Preço,Estoque,Estoque Mínimo,Cores
Terno Clássico Preto,Terno elegante para ocasiões formais,899.90,10,5,"Preto; Cinza"
Terno Executivo Azul,Terno profissional para reuniões,1299.90,15,5,"Azul; Azul Marinho"
```

#### Processo de Importação:
1. Clique no botão "📥 Importar"
2. Selecione o arquivo CSV ou Excel
3. O sistema valida o arquivo e detecta as colunas automaticamente
4. Confirme a importação
5. Produtos serão adicionados ao sistema
6. Erros encontrados serão exibidos (se houver)

#### Dicas:
- Use o formato de exportação do sistema como base
- Certifique-se de que os nomes das colunas estão corretos
- Valores numéricos podem usar vírgula ou ponto como separador decimal
- Cores podem ser separadas por `;` ou `,`
- Linhas vazias são ignoradas automaticamente

---

## 📝 Notas Importantes

### Segurança
- ⚠️ Senhas são salvas em texto plano (NÃO SEGURO para produção)
- ⚠️ Use hash de senhas (bcrypt) em ambiente de produção
- ⚠️ Implemente HTTPS obrigatório

### Armazenamento
- Todos os dados são salvos no `localStorage` do navegador
- Dados não são compartilhados entre navegadores diferentes
- Limpar dados do navegador remove todas as informações
- **Chaves do localStorage:**
  - `usuarios` - Cadastros de usuários
  - `produtos` - Produtos originais (definidos no código)
  - `produtosSalvos` - Produtos adicionados via interface
  - `compras` - Histórico de compras
  - `carrinho` - Carrinho de compras atual
  - `adminPassword` - Senha administrativa personalizada
  - `notificacoesEstoque` - Notificações de estoque baixo

### Performance
- O sistema é otimizado para até 1000 produtos
- Para mais produtos, considere usar um backend com banco de dados
- Tabela Excel suporta ordenação e busca eficiente
- Exportação CSV é rápida mesmo com muitos produtos

---

## 🚀 Funcionalidades Implementadas

### ✅ Sistema Completo de Produtos
- ✅ Adicionar produtos com imagens (URL ou Upload)
- ✅ Gerenciar cores dos produtos
- ✅ Editar produtos existentes
- ✅ Remover produtos
- ✅ Visualização em tabela estilo Excel
- ✅ Ordenação por colunas
- ✅ Busca de produtos
- ✅ Exportação para CSV/Excel
- ✅ Importação de produtos do Excel/CSV

### ✅ Sistema de Estoque
- ✅ Controle de estoque por produto
- ✅ Estoque mínimo configurável
- ✅ Diminuição automática ao finalizar compra
- ✅ Validação de estoque antes de comprar
- ✅ Alertas visuais de estoque baixo
- ✅ Notificações automáticas para admin
- ✅ Reposição rápida de estoque (+10 unidades)

### ✅ Sistema de Autenticação
- ✅ Login de usuários
- ✅ Cadastro de usuários
- ✅ Login administrativo
- ✅ Sessões com expiração
- ✅ Alteração de senhas (usuário e admin)

### ✅ Sistema de Compras
- ✅ Carrinho de compras
- ✅ Histórico de compras
- ✅ Estatísticas de compras por usuário
- ✅ Validação de estoque
- ✅ Suporte a cores nos produtos

### ✅ Interface Administrativa
- ✅ Gerenciamento de cadastros
- ✅ Gerenciamento de produtos (página separada)
- ✅ Gerenciamento de estoque
- ✅ Estatísticas de compras
- ✅ Notificações de estoque

## 🚀 Próximos Passos Sugeridos

1. ✅ ~~Implementar sistema de upload de imagens~~ (Implementado)
2. ✅ ~~Adicionar busca e filtros de produtos~~ (Implementado)
3. ✅ ~~Sistema de estoque com notificações~~ (Implementado)
4. ✅ ~~Tabela estilo Excel para produtos~~ (Implementado)
5. Implementar sistema de avaliações
6. Adicionar cupons de desconto
7. Criar sistema de notificações por e-mail
8. Implementar pagamento online
9. Adicionar filtros avançados na tabela (por status, estoque, etc.)
10. Implementar edição inline na tabela (editar diretamente nas células)

---

**Última atualização:** 2024

## 📖 Guia Rápido de Uso

### Para Usuários:
1. **Cadastro:** Acesse `cadastro.html` e crie sua conta
2. **Login:** Faça login em `login.html`
3. **Comprar:** Navegue pela loja, selecione cores e adicione ao carrinho
4. **Finalizar:** Finalize a compra no carrinho

### Para Administradores:
1. **Login Admin:** Acesse `admin-login.html` (senha padrão: `admin123`)
2. **Gerenciar Produtos:** 
   - Configurações Administrativas → Gerenciar Produtos
   - Adicione, edite ou remova produtos na tabela Excel
   - **Visualizar Loja:** Clique em "👁️ Ver Loja" para ver como os clientes veem a loja
3. **Gerenciar Estoque:**
   - Configurações Administrativas → Gerenciar Estoque
   - Veja alertas e reponha estoque
4. **Ver Estatísticas:**
   - Configurações Administrativas → Estatísticas de Compras
   - Visualize compras por usuário

### Recursos da Tabela Excel:
- **Ordenar:** Clique nos cabeçalhos das colunas
- **Buscar:** Use o campo de busca no topo
- **Importar:** Clique em "Importar" para adicionar produtos de arquivo CSV/Excel
- **Exportar:** Clique em "Exportar" para gerar CSV
- **Visualizar Loja:** Clique em "👁️ Ver Loja" para ver como os clientes veem a loja
- **Editar:** Clique em ✏️ na linha do produto
- **Remover:** Clique em 🗑️ na linha do produto

### Visualização da Loja (Modo Admin):
- **Botão "👁️ Ver Loja":** Disponível na página de gerenciamento de produtos
- **Funcionalidade:** Abre a loja em nova aba como um cliente veria
- **Indicadores Visuais:**
  - Banner no topo indicando "Modo de Visualização"
  - Nome de usuário mostra "👁️ Admin (Visualização)"
  - Banner pode ser fechado clicando em "✕ Fechar"
- **Uso:** Permite ao administrador verificar como os produtos aparecem para os clientes antes de publicar

