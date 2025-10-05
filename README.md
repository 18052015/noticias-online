# 📰 Portal de Notícias Online

Um portal de notícias moderno e responsivo que exibe manchetes em tempo real de diversas fontes internacionais, utilizando HTML, CSS e JavaScript puro.

## 🚀 Características

- **Interface Moderna e Responsiva**: Design limpo e profissional que se adapta a qualquer dispositivo
- **Múltiplas Categorias**: Acesse notícias de diferentes categorias (Geral, Tecnologia, Negócios, Esportes, Entretenimento, Saúde, Ciência)
- **Filtros por País**: Visualize notícias de diferentes países (EUA, Reino Unido, Índia, Austrália, França, Rússia)
- **Fontes Específicas**: Escolha notícias de fontes específicas como CNN, BBC News, Fox News e Google News
- **Atualização Automática**: As notícias são atualizadas automaticamente a cada 5 minutos
- **Sem Necessidade de API Key**: Utiliza uma API pública que não requer autenticação

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e moderna
- **CSS3**: Estilos responsivos com CSS Grid e Flexbox
- **JavaScript (ES6+)**: Lógica de aplicação com Fetch API e manipulação do DOM
- **NewsAPI**: API pública para obtenção de notícias

## 📦 Estrutura do Projeto

```
noticias-online/
├── index.html          # Página principal
├── styles.css          # Estilos do portal
├── script.js           # Lógica da aplicação
├── api-info.md         # Documentação da API
└── README.md           # Este arquivo
```

## 🔧 Como Usar

1. Clone o repositório:
```bash
git clone https://github.com/18052015/noticias-online.git
cd noticias-online
```

2. Abra o arquivo `index.html` em seu navegador preferido

Ou acesse diretamente através do GitHub Pages (se configurado).

## 🌐 API Utilizada

Este projeto utiliza a **NewsAPI** disponibilizada por [SauravKanchan](https://github.com/SauravKanchan/NewsAPI), que fornece acesso gratuito e sem necessidade de chave de API.

**Base URL**: `https://saurav.tech/NewsAPI/`

### Endpoints Disponíveis

- **Top Headlines por Categoria**: `/top-headlines/category/{category}/{country}.json`
- **Notícias por Fonte**: `/everything/{source}.json`
- **Lista de Fontes**: `/sources.json`

### Categorias Disponíveis

- business (Negócios)
- entertainment (Entretenimento)
- general (Geral)
- health (Saúde)
- science (Ciência)
- sports (Esportes)
- technology (Tecnologia)

### Países Suportados

- 🇺🇸 Estados Unidos (us)
- 🇬🇧 Reino Unido (gb)
- 🇮🇳 Índia (in)
- 🇦🇺 Austrália (au)
- 🇫🇷 França (fr)
- 🇷🇺 Rússia (ru)

### Fontes Específicas

- CNN
- BBC News
- Fox News
- Google News

## 💡 Funcionalidades

### Navegação por Categorias
Clique nos botões de categoria no topo da página para filtrar notícias por tema.

### Filtro por País
Use o seletor de país para visualizar notícias de diferentes regiões.

### Filtro por Fonte
Selecione uma fonte específica para ver apenas notícias daquela publicação.

### Cards Interativos
Cada notícia é exibida em um card com:
- Imagem de destaque
- Título da notícia
- Descrição resumida
- Nome da fonte
- Autor
- Data de publicação
- Link para ler a notícia completa

## 🎨 Design

O portal utiliza um design moderno com:
- Paleta de cores profissional (azul e laranja)
- Tipografia limpa e legível
- Animações suaves e transições
- Layout responsivo para mobile, tablet e desktop
- Cards com efeito hover
- Loading spinner durante carregamento

## 🔄 Atualização de Dados

As notícias são atualizadas automaticamente a cada 5 minutos para garantir que você sempre tenha acesso às informações mais recentes.

## 📱 Responsividade

O portal é totalmente responsivo e se adapta perfeitamente a:
- Smartphones (< 480px)
- Tablets (480px - 768px)
- Desktops (> 768px)

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:
1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 👨‍💻 Desenvolvedor

Desenvolvido com ❤️ usando HTML, CSS e JavaScript puro.

## 🙏 Agradecimentos

- [SauravKanchan](https://github.com/SauravKanchan) pela API de notícias gratuita
- [NewsAPI.org](https://newsapi.org/) pela fonte original dos dados

---

**Nota**: Este é um projeto educacional e demonstrativo. As notícias são fornecidas por fontes externas e podem ter um pequeno atraso em relação ao tempo real.
