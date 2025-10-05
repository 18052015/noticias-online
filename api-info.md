# API Selecionada: NewsAPI (SauravKanchan)

## Informações Gerais
- **URL Base**: `https://saurav.tech/NewsAPI/`
- **Vantagens**: Não requer chave de API, sem limite de requisições
- **Desvantagens**: Levemente atrasada (atualizada periodicamente)

## Endpoints Disponíveis

### 1. Top Headlines por Categoria e País
```
https://saurav.tech/NewsAPI/top-headlines/category/<category>/<country_code>.json
```

**Categorias disponíveis:**
- business
- entertainment
- general
- health
- science
- sports
- technology

**Países disponíveis:**
- in (Índia)
- us (EUA)
- au (Austrália)
- ru (Rússia)
- fr (França)
- gb (Reino Unido)

### 2. Tudo de uma Fonte Específica
```
https://saurav.tech/NewsAPI/everything/<source_id>.json
```

**Fontes disponíveis:**
- bbc-news (BBC News)
- cnn (CNN)
- fox-news (Fox News)
- google-news (Google News)

### 3. Lista de Fontes
```
https://saurav.tech/NewsAPI/sources.json
```

## Exemplos de URLs
- https://saurav.tech/NewsAPI/top-headlines/category/health/in.json
- https://saurav.tech/NewsAPI/everything/cnn.json
- https://saurav.tech/NewsAPI/sources.json

## Estrutura de Resposta
```json
{
  "status": "ok",
  "totalResults": 70,
  "articles": [
    {
      "source": {
        "id": null,
        "name": "Source Name"
      },
      "author": "Author Name",
      "title": "Article Title",
      "description": "Article Description",
      "url": "https://...",
      "urlToImage": "https://...",
      "publishedAt": "2020-04-19T14:41:24Z",
      "content": "Article content..."
    }
  ]
}
```
