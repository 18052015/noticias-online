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

// Notícias simuladas em português (fake news para demonstração)
const fakeNewsDatabase = {
    general: [
        {
            source: { name: 'Portal Brasil News' },
            author: 'João Silva',
            title: 'Governo anuncia novo programa de incentivo à tecnologia nacional',
            description: 'Ministério da Ciência e Tecnologia apresenta iniciativa que promete investir bilhões em startups brasileiras nos próximos cinco anos.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/4f46e5/ffffff?text=Brasil+News',
            publishedAt: new Date().toISOString()
        },
        {
            source: { name: 'Jornal Nacional Online' },
            author: 'Maria Santos',
            title: 'Brasileiros conquistam medalhas em competição internacional de robótica',
            description: 'Equipe formada por estudantes de São Paulo supera mais de 50 países e traz ouro para o Brasil em torneio mundial.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/059669/ffffff?text=Rob%C3%B3tica',
            publishedAt: new Date(Date.now() - 3600000).toISOString()
        },
        {
            source: { name: 'Diário Digital' },
            author: 'Carlos Oliveira',
            title: 'Pesquisa revela que 80% dos brasileiros preferem trabalho híbrido',
            description: 'Estudo realizado com mais de 10 mil profissionais mostra mudança no comportamento do mercado de trabalho pós-pandemia.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/dc2626/ffffff?text=Trabalho',
            publishedAt: new Date(Date.now() - 7200000).toISOString()
        }
    ],
    technology: [
        {
            source: { name: 'TecnoBrasil' },
            author: 'Ana Paula Tech',
            title: 'Startup brasileira desenvolve IA que detecta doenças com 95% de precisão',
            description: 'Tecnologia inovadora criada em Florianópolis promete revolucionar diagnósticos médicos e já atrai investidores internacionais.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/7c3aed/ffffff?text=IA+M%C3%A9dica',
            publishedAt: new Date().toISOString()
        },
        {
            source: { name: 'Portal Tech' },
            author: 'Ricardo Souza',
            title: 'Brasil se torna líder em desenvolvimento de apps na América Latina',
            description: 'Segundo relatório internacional, país ultrapassou México e Argentina em número de aplicativos criados em 2024.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/0891b2/ffffff?text=Apps',
            publishedAt: new Date(Date.now() - 5400000).toISOString()
        },
        {
            source: { name: 'Inovação Digital' },
            author: 'Fernanda Lima',
            title: 'Nova tecnologia 6G começa a ser testada em universidades brasileiras',
            description: 'Pesquisadores da USP e UNICAMP iniciam experimentos com a próxima geração de conectividade móvel.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/ea580c/ffffff?text=6G',
            publishedAt: new Date(Date.now() - 10800000).toISOString()
        }
    ],
    business: [
        {
            source: { name: 'Economia Hoje' },
            author: 'Paulo Mendes',
            title: 'Bolsa de valores atinge maior alta dos últimos 12 meses',
            description: 'Ibovespa fecha em alta de 3,5% impulsionado por setor de tecnologia e commodities agrícolas.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/16a34a/ffffff?text=Bolsa',
            publishedAt: new Date().toISOString()
        },
        {
            source: { name: 'Negócios Brasil' },
            author: 'Juliana Costa',
            title: 'Empresas brasileiras lideram ranking de sustentabilidade na América do Sul',
            description: 'Três companhias nacionais aparecem entre as 10 mais sustentáveis do continente em relatório da ONU.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/65a30d/ffffff?text=Sustentabilidade',
            publishedAt: new Date(Date.now() - 7200000).toISOString()
        },
        {
            source: { name: 'Mercado Financeiro' },
            author: 'Roberto Alves',
            title: 'Setor de e-commerce cresce 45% no primeiro trimestre',
            description: 'Vendas online batem recorde histórico com aumento significativo em todas as categorias de produtos.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/0284c7/ffffff?text=E-commerce',
            publishedAt: new Date(Date.now() - 14400000).toISOString()
        }
    ],
    sports: [
        {
            source: { name: 'Esporte Total' },
            author: 'Marcos Pereira',
            title: 'Seleção brasileira vence amistoso internacional por 4 a 1',
            description: 'Com gols de três jogadores diferentes, Brasil domina partida e se prepara para próximas competições.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/eab308/ffffff?text=Futebol',
            publishedAt: new Date().toISOString()
        },
        {
            source: { name: 'Lance Esportivo' },
            author: 'Carla Rodrigues',
            title: 'Atleta brasileira quebra recorde mundial nos 100m rasos',
            description: 'Com tempo de 10,49 segundos, velocista paulista entra para a história do atletismo mundial.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/f97316/ffffff?text=Atletismo',
            publishedAt: new Date(Date.now() - 3600000).toISOString()
        },
        {
            source: { name: 'Placar Online' },
            author: 'Diego Santos',
            title: 'Campeonato brasileiro tem rodada com média de 3 gols por jogo',
            description: 'Fim de semana emocionante marca a competição nacional com partidas disputadas e muitos gols.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/ef4444/ffffff?text=Brasileir%C3%A3o',
            publishedAt: new Date(Date.now() - 10800000).toISOString()
        }
    ],
    entertainment: [
        {
            source: { name: 'Cultura Pop' },
            author: 'Beatriz Martins',
            title: 'Filme brasileiro é indicado ao Oscar em três categorias',
            description: 'Produção nacional concorre nas categorias de Melhor Filme Estrangeiro, Direção e Roteiro Original.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/ec4899/ffffff?text=Cinema',
            publishedAt: new Date().toISOString()
        },
        {
            source: { name: 'Entretenimento News' },
            author: 'Lucas Ferreira',
            title: 'Nova série brasileira bate recorde de audiência em plataforma de streaming',
            description: 'Produção nacional alcança 50 milhões de visualizações na primeira semana de lançamento.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/8b5cf6/ffffff?text=Streaming',
            publishedAt: new Date(Date.now() - 7200000).toISOString()
        },
        {
            source: { name: 'Show Business' },
            author: 'Amanda Silva',
            title: 'Festival de música reúne mais de 100 mil pessoas em São Paulo',
            description: 'Evento com artistas nacionais e internacionais marca retorno dos grandes festivais no país.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/06b6d4/ffffff?text=Festival',
            publishedAt: new Date(Date.now() - 14400000).toISOString()
        }
    ],
    health: [
        {
            source: { name: 'Saúde Brasil' },
            author: 'Dra. Patricia Almeida',
            title: 'Pesquisadores brasileiros descobrem nova forma de tratamento para diabetes',
            description: 'Estudo realizado na FMUSP apresenta método inovador que pode beneficiar milhões de pacientes.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/10b981/ffffff?text=Sa%C3%BAde',
            publishedAt: new Date().toISOString()
        },
        {
            source: { name: 'Medicina Hoje' },
            author: 'Dr. Roberto Lima',
            title: 'Brasil amplia programa de vacinação para novas faixas etárias',
            description: 'Ministério da Saúde anuncia expansão de campanha nacional de imunização com novas vacinas.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/3b82f6/ffffff?text=Vacina%C3%A7%C3%A3o',
            publishedAt: new Date(Date.now() - 5400000).toISOString()
        },
        {
            source: { name: 'Bem Estar Online' },
            author: 'Dra. Mariana Costa',
            title: 'Estudo revela benefícios da dieta mediterrânea para brasileiros',
            description: 'Pesquisa com 5 mil voluntários mostra redução de 40% em doenças cardiovasculares.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/14b8a6/ffffff?text=Nutri%C3%A7%C3%A3o',
            publishedAt: new Date(Date.now() - 10800000).toISOString()
        }
    ],
    science: [
        {
            source: { name: 'Ciência Brasileira' },
            author: 'Prof. André Carvalho',
            title: 'Cientistas brasileiros descobrem nova espécie na Amazônia',
            description: 'Expedição científica identifica primata desconhecido em região remota da floresta tropical.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/22c55e/ffffff?text=Amaz%C3%B4nia',
            publishedAt: new Date().toISOString()
        },
        {
            source: { name: 'Pesquisa & Desenvolvimento' },
            author: 'Dra. Camila Ribeiro',
            title: 'Brasil lança satélite de monitoramento ambiental mais avançado da América Latina',
            description: 'Tecnologia nacional permitirá rastreamento em tempo real de desmatamento e queimadas.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/6366f1/ffffff?text=Sat%C3%A9lite',
            publishedAt: new Date(Date.now() - 7200000).toISOString()
        },
        {
            source: { name: 'Inovação Científica' },
            author: 'Prof. Eduardo Martins',
            title: 'Pesquisa brasileira sobre energia solar é destaque em revista internacional',
            description: 'Estudo da UNICAMP sobre células fotovoltaicas é publicado na Nature e atrai atenção mundial.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x200/f59e0b/ffffff?text=Energia+Solar',
            publishedAt: new Date(Date.now() - 14400000).toISOString()
        }
    ]
};

// Função para formatar data
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
        const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
        if (diffHours === 0) {
            const diffMinutes = Math.floor(diffTime / (1000 * 60));
            return `${diffMinutes} minuto${diffMinutes !== 1 ? 's' : ''} atrás`;
        }
        return `${diffHours} hora${diffHours !== 1 ? 's' : ''} atrás`;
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

// Função para obter notícias simuladas em português
function getFakeNewsInPortuguese(category) {
    return fakeNewsDatabase[category] || fakeNewsDatabase.general;
}

// Função para buscar notícias
async function fetchNews() {
    try {
        // Mostrar loading
        loadingElement.style.display = 'block';
        errorElement.style.display = 'none';
        newsContainer.innerHTML = '';
        
        // Priorizar notícias simuladas em português
        loadingElement.style.display = 'none';
        
        if (currentSource) {
            // Se uma fonte específica foi selecionada, ainda tentar buscar da API
            try {
                const url = `${API_BASE_URL}/everything/${currentSource}.json`;
                const response = await fetch(url);
                
                if (response.ok) {
                    const data = await response.json();
                    if (data.status === 'ok' && data.articles && data.articles.length > 0) {
                        displayNews(data.articles);
                        return;
                    }
                }
            } catch (error) {
                console.log('API não disponível, usando notícias simuladas');
            }
        }
        
        // Usar notícias simuladas em português
        const fakeNews = getFakeNewsInPortuguese(currentCategory);
        displayNews(fakeNews);
        
    } catch (error) {
        console.error('Erro ao buscar notícias:', error);
        loadingElement.style.display = 'none';
        
        // Usar notícias simuladas como fallback
        const fakeNews = getFakeNewsInPortuguese(currentCategory);
        displayNews(fakeNews);
    }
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

// Atualizar notícias a cada 5 minutos (simulando atualização)
setInterval(() => {
    // Atualizar timestamps das notícias fake para simular novidade
    Object.keys(fakeNewsDatabase).forEach(category => {
        fakeNewsDatabase[category].forEach((article, index) => {
            const randomHours = Math.floor(Math.random() * 24);
            article.publishedAt = new Date(Date.now() - randomHours * 3600000).toISOString();
        });
    });
    
    fetchNews();
}, 5 * 60 * 1000);
