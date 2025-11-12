# 🏪 Loja de Ternos - Elegância & Estilo

<div align="center">

![Version](https://img.shields.io/badge/version-1.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

**Uma loja virtual completa e moderna especializada em venda de ternos**

[Features](#-funcionalidades) • [Instalação](#-como-usar) • [Documentação](#-documentação) • [Contato](#-contato)

</div>

---

## 📋 Sobre o Projeto

**Elegância & Estilo** é uma aplicação web completa de e-commerce desenvolvida com HTML5, CSS3 e JavaScript puro (Vanilla JS). O sistema oferece uma experiência completa tanto para clientes quanto para administradores, com funcionalidades avançadas de gerenciamento de produtos, estoque, compras e sistema de mensagens em tempo real.

### 🎯 Características Principais

- ✨ **Interface moderna** com animações estilo PlayStation 4
- 🛍️ **Sistema completo de e-commerce** com carrinho de compras
- 👨‍💼 **Área administrativa** completa e intuitiva
- 💬 **Sistema de mensagens** entre cliente e vendedor
- 📊 **Gerenciamento de produtos** em formato de tabela Excel
- 📦 **Controle de estoque** automático com notificações
- 🎨 **Seleção de cores** personalizada para cada produto
- 📈 **Estatísticas de vendas** detalhadas
- 📥 **Importação/Exportação** de produtos via CSV/Excel

---

## ✨ Funcionalidades

### 🛍️ Para Clientes

- ✅ Sistema de cadastro e login
- ✅ Catálogo completo de produtos
- ✅ Seleção de cores por produto
- ✅ Carrinho de compras
- ✅ Finalização de compra
- ✅ Histórico de compras
- ✅ Configurações de perfil
- ✅ Chat com vendedor em tempo real
- ✅ Notificações de mensagens não lidas

### 🔧 Para Administradores

- ✅ Login administrativo seguro
- ✅ Gerenciamento completo de produtos
- ✅ Upload de imagens ou uso de URLs
- ✅ Tabela Excel para gerenciamento de produtos
- ✅ Importação/Exportação de produtos (CSV/Excel)
- ✅ Controle de estoque automático
- ✅ Alertas de estoque baixo
- ✅ Estatísticas de compras por usuário
- ✅ Gerenciamento de cadastros
- ✅ Sistema de mensagens com clientes
- ✅ Visualização da loja como cliente

---

## 🚀 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização avançada com animações
- **JavaScript (Vanilla)** - Lógica e interatividade
- **localStorage** - Armazenamento local de dados
- **sessionStorage** - Gerenciamento de sessões
- **FileReader API** - Upload de imagens
- **Blob API** - Exportação de arquivos

---

## 📦 Estrutura do Projeto

```
├── 📄 login.html                 # Página de login
├── 📄 cadastro.html              # Página de cadastro
├── 📄 loja.html                  # Página principal da loja
├── 📄 chat.html                  # Chat do cliente
├── 📄 configuracoes.html         # Configurações do usuário
├── 📄 admin-login.html           # Login administrativo
├── 📄 mensagens.html             # Mensagens dos clientes (admin)
├── 📄 ver-cadastros.html         # Gerenciamento de cadastros
├── 📄 admin-configuracoes.html   # Configurações administrativas
├── 📄 gerenciar-produtos.html    # Gerenciamento de produtos
├── 📄 ps4-animations.css         # Animações estilo PlayStation 4
├── 📁 css/                       # Estilos CSS
│   ├── login.css
│   ├── cadastro.css
│   ├── loja.css
│   ├── chat.css
│   ├── configuracoes.css
│   └── ...
├── 📁 js/                        # Scripts JavaScript
│   ├── animations.js
│   ├── login.js
│   ├── cadastro.js
│   ├── loja.js
│   ├── chat.js
│   ├── mensagens.js
│   └── ...
└── 📁 docs/                      # Documentação
    ├── DESCRICAO_DO_SITE.md
    └── DOCUMENTACAO.md
```

---

## 🎮 Como Usar

### 📥 Instalação

1. **Clone o repositório:**
```bash
git clone https://github.com/seu-usuario/loja-ternos.git
cd loja-ternos
```

2. **Abra o projeto:**
   - Abra o arquivo `login.html` em um navegador moderno
   - Ou use um servidor local (recomendado):
   ```bash
   # Usando Python
   python -m http.server 8000
   
   # Usando Node.js (http-server)
   npx http-server
   
   # Usando PHP
   php -S localhost:8000
   ```

3. **Acesse no navegador:**
   - `http://localhost:8000/login.html`

### 👤 Para Clientes

1. **Cadastro:**
   - Acesse `cadastro.html`
   - Preencha seus dados
   - Crie sua conta

2. **Login:**
   - Acesse `login.html`
   - Faça login com suas credenciais

3. **Comprar:**
   - Navegue pelos produtos
   - Selecione cores
   - Adicione ao carrinho
   - Finalize a compra

4. **Chat:**
   - Clique no ícone 💬 no header
   - Envie mensagens para o vendedor
   - Receba respostas em tempo real

### 🔐 Para Administradores

1. **Login Administrativo:**
   - Acesse `login.html`
   - Clique em "🔐 Login como Administrador"
   - Senha padrão: `admin123`

2. **Gerenciar Produtos:**
   - Acesse "Configurações Administrativas"
   - Clique em "➕ Gerenciar Produtos"
   - Adicione, edite ou remova produtos
   - Importe/Exporte produtos via CSV/Excel

3. **Gerenciar Estoque:**
   - Acesse "Configurações Administrativas"
   - Seção "📦 Gerenciar Estoque"
   - Veja alertas e reponha estoque

4. **Mensagens:**
   - Clique no ícone 💬 na área administrativa
   - Veja todas as conversas com clientes
   - Responda às mensagens

5. **Estatísticas:**
   - Acesse "Configurações Administrativas"
   - Seção "📊 Estatísticas de Compras"
   - Visualize vendas por usuário

---

## 📚 Documentação

### 📖 Documentação Completa

- **[DESCRICAO_DO_SITE.md](DESCRICAO_DO_SITE.md)** - Descrição completa do projeto
- **[DOCUMENTACAO.md](DOCUMENTACAO.md)** - Documentação técnica detalhada

### 🔑 Credenciais Padrão

#### Administrador
- **Senha padrão:** `admin123`
- **Alterar senha:** Configurações Administrativas → Alterar Senha Administrativa

#### Cliente
- Crie sua conta através da página de cadastro

---

## 🎨 Recursos Visuais

### Animações
- Partículas animadas no fundo
- Formas flutuantes
- Efeitos de clique interativos
- Gradientes modernos

### Design
- Interface responsiva
- Cores profissionais
- Animações suaves
- Feedback visual em todas as ações

---

## 🔒 Segurança

### ⚠️ Importante para Produção

Este projeto foi desenvolvido para **demonstração e aprendizado**. Para uso em produção, é necessário:

- ✅ Implementar hash de senhas (bcrypt)
- ✅ HTTPS obrigatório
- ✅ Backend com banco de dados
- ✅ Validação server-side
- ✅ Proteção contra XSS e CSRF
- ✅ Sistema de autenticação robusto

### 🔐 Segurança Atual

- Autenticação de usuários e administradores
- Sessões com expiração automática
- Proteção de rotas administrativas
- Escape de HTML para prevenir XSS
- Validação de dados em formulários

---

## 📊 Funcionalidades Avançadas

### 📦 Sistema de Estoque
- Controle automático de estoque
- Alertas de estoque baixo
- Notificações automáticas
- Reposição rápida (+10 unidades)

### 💬 Sistema de Mensagens
- Chat em tempo real entre cliente e vendedor
- Notificações de mensagens não lidas
- Histórico completo de conversas
- Interface estilo messenger

### 📊 Tabela Excel
- Visualização em formato de tabela
- Ordenação por colunas
- Busca em tempo real
- Importação/Exportação CSV/Excel

### 🎨 Seleção de Cores
- Múltiplas cores por produto
- Seletor visual de cores
- Cores salvas no carrinho
- Exibição de cor selecionada

---

## 🛠️ Desenvolvimento

### 📝 Estrutura de Dados

#### Produto
```javascript
{
    id: 1,
    nome: 'Terno Clássico Preto',
    descricao: 'Descrição...',
    preco: 899.90,
    emoji: '👔',
    imagem: 'url-ou-base64',
    estoque: 10,
    estoqueMinimo: 5,
    cores: [
        { nome: 'Preto', codigo: '#000000' }
    ],
    corSelecionada: '#000000'
}
```

#### Usuário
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

### 🔧 Chaves do localStorage

- `usuarios` - Cadastros de usuários
- `produtos` - Produtos originais
- `produtosSalvos` - Produtos adicionados
- `compras` - Histórico de compras
- `carrinho` - Carrinho de compras
- `mensagens` - Mensagens do chat
- `adminPassword` - Senha administrativa
- `notificacoesEstoque` - Notificações de estoque

---

## 📱 Responsividade

O site é totalmente responsivo e funciona perfeitamente em:
- 💻 Computadores desktop
- 📱 Tablets
- 📱 Smartphones
- 🖥️ Telas grandes

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

### 📋 Padrões de Código

- Use nomes descritivos para variáveis e funções
- Adicione comentários em português
- Mantenha a estrutura de pastas organizada
- Siga o padrão de código existente

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👨‍💻 Autor

**Desenvolvido com ❤️**

- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- Email: seu-email@example.com

---

## 🙏 Agradecimentos

- Animações inspiradas no design do PlayStation 4
- Comunidade open source
- Todos os contribuidores

---

## 📈 Roadmap

### Próximas Funcionalidades

- [ ] Sistema de avaliações de produtos
- [ ] Cupons de desconto
- [ ] Notificações por e-mail
- [ ] Integração com gateway de pagamento
- [ ] Sistema de favoritos
- [ ] Histórico de navegação
- [ ] Recomendações de produtos
- [ ] Modo escuro/claro
- [ ] Multi-idioma
- [ ] PWA (Progressive Web App)

---

## 🐛 Problemas Conhecidos

- Dados são armazenados apenas no navegador local
- Senhas em texto plano (não seguro para produção)
- Limitações do localStorage para grandes volumes de dados

---

## 💡 Dicas de Uso

### Para Desenvolvedores

1. **Adicionar Produtos:**
   - Use a interface administrativa ou edite `js/loja.js`
   - Suporte a imagens (URL ou Upload)
   - Múltiplas cores por produto

2. **Personalizar:**
   - Cores: Edite `ps4-animations.css` e arquivos CSS
   - Animações: Modifique `js/animations.js`
   - Produtos: Edite `js/loja.js` ou use a interface admin

3. **Debug:**
   - Use o console do navegador (F12)
   - Verifique o localStorage
   - Confira os logs no console

### Para Usuários

1. **Primeira Vez:**
   - Crie uma conta
   - Explore os produtos
   - Adicione itens ao carrinho
   - Teste o sistema de mensagens

2. **Dicas:**
   - Selecione cores antes de adicionar ao carrinho
   - Verifique o estoque antes de comprar
   - Use o chat para tirar dúvidas
   - Consulte o histórico de compras

---

## 📞 Suporte

Para dúvidas ou problemas:

- 📧 Email: seu-email@example.com
- 💬 Issues: [GitHub Issues](https://github.com/seu-usuario/loja-ternos/issues)
- 📖 Documentação: Veja [DOCUMENTACAO.md](DOCUMENTACAO.md)

---

## ⭐ Star History

Se este projeto foi útil para você, considere dar uma ⭐ no repositório!

---

<div align="center">

**Desenvolvido com ❤️ para proporcionar a melhor experiência de compra online de ternos.**

[⬆ Voltar ao topo](#-loja-de-ternos---elegância--estilo)

</div>

