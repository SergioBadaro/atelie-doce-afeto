# Ateliê Doce Afeto

Site de apresentação e cardápio para uma confeitaria artesanal. O projeto foi criado com React e Vite e permite que clientes escolham produtos, montem uma sacola e enviem os detalhes do pedido pelo WhatsApp. Não há checkout nem pagamento online: valores finais, entrega e horário são confirmados diretamente com o ateliê.

## Funcionalidades

- Página inicial com apresentação do ateliê e chamadas para o cardápio e a história.
- Seção “Nossa História” com informações sobre o preparo artesanal.
- Cardápio com filtros por categoria: todos, bolos caseiros, bolos de festa e docinhos/sobremesas.
- Cards com imagem, descrição, unidade e preço em reais.
- Sacola de pedidos com inclusão de produtos, ajuste de quantidade, remoção de itens e total estimado.
- Formulário de pedido com nome, opção de retirada ou entrega, endereço para entrega e observações opcionais.
- Envio do resumo do pedido para o WhatsApp em uma nova aba.
- Atalhos para contato pelo WhatsApp no rodapé e em um botão flutuante.
- Layout responsivo com navegação mobile.

## Tecnologias

- React 18
- Vite 5
- JavaScript (ES modules)
- Lucide React para ícones
- CSS próprio

## Requisitos

- Node.js e npm instalados.

## Executar localmente

1. Clone ou baixe o projeto e abra a pasta no terminal.
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra no navegador o endereço informado pelo Vite (por padrão, `http://localhost:5173`).

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite. |
| `npm run build` | Gera a versão de produção na pasta `dist/`. |
| `npm run preview` | Serve localmente a versão de produção gerada. |

## Estrutura do projeto

```text
.
├── index.html
├── package.json
├── public/
│   └── images/                # Imagens locais dos produtos
├── src/
│   ├── App.jsx                # Composição da página e estado da sacola
│   ├── components/
│   │   ├── About.jsx          # História e diferenciais do ateliê
│   │   ├── CartDrawer.jsx     # Sacola e formulário para pedido via WhatsApp
│   │   ├── Footer.jsx         # Informações e contato
│   │   ├── FloatingWhatsapp.jsx
│   │   ├── Header.jsx         # Navegação e contador da sacola
│   │   ├── Hero.jsx           # Apresentação inicial
│   │   └── MenuSection.jsx    # Filtros e cards do cardápio
│   ├── data/
│   │   └── products.js        # Dados da loja, categorias e produtos
│   ├── main.jsx               # Ponto de entrada React
│   └── styles/
│       └── global.css         # Estilos e layout responsivo
└── vite.config.js
```

## Personalização

As informações principais ficam em `src/data/products.js`:

- `WHATSAPP_NUMBER`: telefone que recebe os pedidos, em formato internacional, somente números (DDI + DDD + telefone). O valor atual (`5511999999999`) é um exemplo e deve ser substituído pelo número real do ateliê.
- `STORE_INFO`: nome, textos de apresentação, horário, informações de retirada/entrega e antecedência para encomendas.
- `CATEGORIES`: identificadores e rótulos dos filtros do cardápio.
- `PRODUCTS`: nome, categoria, preço, unidade, descrição e imagem de cada item.

Para usar uma imagem local, coloque o arquivo em `public/images/` e informe o caminho a partir da raiz do site, por exemplo: `/images/bolo-cenoura.png`. Também é possível informar uma URL pública de imagem. As cores, tipografia, espaçamentos e regras responsivas podem ser ajustados em `src/styles/global.css`.

## Cardápio cadastrado

O catálogo inicial contém:

- Bolo Caseiro de Cenoura com Chocolate
- Bolo Caseiro de Chantininho
- Bolo de Chocolate com Frutas Vermelhas
- Bolo Red Velvet com Cream Cheese
- Caixa com 25 Brigadeiros Gourmet
- Torta de Limão Siciliano

Os preços, descrições, unidades, categorias e imagens atuais são dados de demonstração e podem ser editados em `src/data/products.js`.

## Build e publicação

Execute `npm run build` para gerar os arquivos estáticos em `dist/`. Publique o conteúdo dessa pasta em um serviço de hospedagem compatível com sites estáticos. `npm run preview` permite verificar o build localmente antes da publicação.

O site utiliza fontes do Google Fonts e algumas imagens externas; esses recursos dependem de conexão com a internet. As imagens locais de produtos ficam em `public/images/` e são copiadas para o build pelo Vite.
