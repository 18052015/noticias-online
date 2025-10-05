// Configuração da API
const API_BASE_URL = 'https://saurav.tech/NewsAPI';

// Estado da aplicação
let currentCategory = 'general';
let currentCountry = 'us';
let currentSource = '';

// Elementos do DOM
const newsContainer = document.getElementById('news-container');
const loadingElement = document.getElementById('loading');
const errorElement = document.getElementById('error');
const navButtons = document.querySelectorAll('.nav-btn');
const countrySelect = document.getElementById('country-select');
const sourceSelect = document.getElementById('source-select');

// Função para formatar data
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
        return 'Hoje';
    } else if (diffDays === 1) {
        return 'Ontem';
    } else if (diffDays < 7) {
        return `${diffDays} dias atrás`;
    } else {
        return date.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    }
}

// Função para criar card de notícia
function createNewsCard(article) {
    const card = document.createElement('div');
    card.className = 'news-card';
    
    const imageUrl = article.urlToImage || 'https://via.placeholder.com/400x200?text=Sem+Imagem';
    const title = article.title || 'Sem título';
    const description = article.description || 'Descrição não disponível.';
    const source = article.source?.name || 'Fonte desconhecida';
    const author = article.author || 'Autor desconhecido';
    const publishedAt = article.publishedAt ? formatDate(article.publishedAt) : 'Data desconhecida';
    const url = article.url || '#';
    
    card.innerHTML = `
        <img src="${imageUrl}" alt="${title}" class="news-image" onerror="this.src='https://via.placeholder.com/400x200?text=Sem+Imagem'">
        <div class="news-content">
            <span class="news-source">${source}</span>
            <h3 class="news-title">${title}</h3>
            <p class="news-description">${description}</p>
            <div class="news-meta">
                <span class="news-author">Por: ${author}</span>
                <span class="news-date">${publishedAt}</span>
            </div>
            <a href="${url}" target="_blank" rel="noopener noreferrer" class="news-link">Ler mais →</a>
        </div>
    `;
    
    return card;
}

// Função para exibir notícias
function displayNews(articles) {
    newsContainer.innerHTML = '';
    
    if (!articles || articles.length === 0) {
        newsContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <h3>Nenhuma notícia encontrada</h3>
                <p>Tente selecionar outra categoria ou país.</p>
            </div>
        `;
        return;
    }
    
    articles.forEach(article => {
        const card = createNewsCard(article);
        newsContainer.appendChild(card);
    });
}

// Função para buscar notícias
async function fetchNews() {
    try {
        // Mostrar loading
        loadingElement.style.display = 'block';
        errorElement.style.display = 'none';
        newsContainer.innerHTML = '';
        
        let url;
        
        // Se uma fonte específica foi selecionada
        if (currentSource) {
            url = `${API_BASE_URL}/everything/${currentSource}.json`;
        } else {
            // Caso contrário, buscar por categoria e país
            url = `${API_BASE_URL}/top-headlines/category/${currentCategory}/${currentCountry}.json`;
        }
        
        console.log('Fetching from:', url);
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Esconder loading
        loadingElement.style.display = 'none';
        
        if (data.status === 'ok' && data.articles) {
            displayNews(data.articles);
        } else {
            throw new Error('Formato de resposta inválido');
        }
        
    } catch (error) {
        console.error('Erro ao buscar notícias:', error);
        loadingElement.style.display = 'none';
        errorElement.style.display = 'block';
        
        // Tentar exibir dados simulados em caso de erro
        displayFallbackNews();
    }
}

// Função para exibir notícias simuladas (fallback)
function displayFallbackNews() {
    const fallbackArticles = [
        {
            source: { name: 'Tech News' },
            author: 'João Silva',
            title: 'Nova tecnologia revoluciona o mercado de desenvolvimento web',
            description: 'Desenvolvedores ao redor do mundo estão adotando novas ferramentas que prometem aumentar a produtividade em até 50%.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200?text=Tech+News',
            publishedAt: new Date().toISOString()
        },
        {
            source: { name: 'Business Today' },
            author: 'Maria Santos',
            title: 'Mercado financeiro apresenta crescimento surpreendente',
            description: 'Analistas apontam que o setor financeiro está em franca expansão, com previsões otimistas para os próximos trimestres.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200?text=Business',
            publishedAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
            source: { name: 'Sports World' },
            author: 'Carlos Oliveira',
            title: 'Campeonato mundial bate recordes de audiência',
            description: 'O evento esportivo mais esperado do ano superou todas as expectativas, atraindo milhões de espectadores globalmente.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200?text=Sports',
            publishedAt: new Date(Date.now() - 172800000).toISOString()
        }
    ];
    
    errorElement.style.display = 'none';
    displayNews(fallbackArticles);
}

// Event listeners para botões de navegação
navButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remover classe active de todos os botões
        navButtons.forEach(btn => btn.classList.remove('active'));
        
        // Adicionar classe active ao botão clicado
        button.classList.add('active');
        
        // Atualizar categoria
        currentCategory = button.dataset.category;
        currentCountry = button.dataset.country;
        
        // Resetar fonte específica
        sourceSelect.value = '';
        currentSource = '';
        
        // Buscar notícias
        fetchNews();
    });
});

// Event listener para seleção de país
countrySelect.addEventListener('change', (e) => {
    currentCountry = e.target.value;
    
    // Resetar fonte específica
    sourceSelect.value = '';
    currentSource = '';
    
    fetchNews();
});

// Event listener para seleção de fonte
sourceSelect.addEventListener('change', (e) => {
    currentSource = e.target.value;
    
    if (currentSource) {
        // Desativar botões de categoria quando uma fonte específica é selecionada
        navButtons.forEach(btn => btn.classList.remove('active'));
    } else {
        // Reativar o botão da categoria atual
        const activeBtn = document.querySelector(`[data-category="${currentCategory}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
    }
    
    fetchNews();
});

// Carregar notícias iniciais
fetchNews();

// Atualizar notícias a cada 5 minutos
setInterval(fetchNews, 5 * 60 * 1000);
