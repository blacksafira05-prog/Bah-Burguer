cat << 'EOF' > README.md
# 🍔 Bah Burguer

Este não é apenas um site, e sim um protótipo completo de cardápio digital e delivery que pode ser configurado para qualquer hamburgueria ou comércio gastronômico que queira vender online.

## Escopo do projeto

- **Catálogo de Produtos** → Exibição dinâmica de cartões com imagens, descrições, tags de destaque/promoção, preços formatados em Real (BRL) e modal de detalhes com adicionais e observações.
- **Busca de Produtos** → Barra de pesquisa em tempo real para encontrar lanches, combos, batatas, sobremesas e bebidas diretamente pelo nome, categoria ou ingrediente.
- **Filtros por Categoria** → O usuário pode filtrar os produtos pelas categorias disponíveis na loja (`Promoções`, `Burgers Artesanais`, `Lanches de Frango`, `Combos`, `Batatas`, `Sobremesas` e `Bebidas`) ou visualizar todo o cardápio.
- **Sacola de Compras (Carrinho)** → Adição, edição e remoção de itens na sacola, controle de quantidades, sugestões de compra (*"Peça também"*), persistência via `localStorage` e cálculo automático de subtotal, taxa de entrega e valor total.
- **Checkout com PIX e Tele-Entrega** → Cálculo dinâmico de tele-entrega por bairro em Gravataí/RS (com frete grátis a partir de R$ 100,00), geração de QR Code PIX via `<canvas>` com código *Copia e Cola*, confirmação de pagamento, programa de pontos e rastreamento de entrega em tempo real.

## Tecnologias utilizadas

### Frontend
- **HTML5, CSS3 e JavaScript (ES6+)** → Estrutura semântica, layout responsivo customizado (CSS Grid e Flexbox) e lógica completa da aplicação.
- **HTML5 Canvas & Web Storage (`localStorage`)** → Geração dinâmica do QR Code de pagamento PIX e persistência local da sacola, pedidos realizados, cadastro do cliente e pontuação de fidelidade.

### Outras Ferramentas
- **Git e GitHub** → Controle de versão com fluxo de branches (`feat/bah-burguer-v2` → `main`) e hospedagem do repositório.
- **GitHub Pages** → Publicação e disponibilização da vitrine digital em produção.

## Objetivos

- Criar uma vitrine virtual e cardápio digital funcional que permita pesquisar, personalizar, visualizar e adicionar produtos à sacola de compras.
- Praticar o gerenciamento de estado no front-end, manipulação dinâmica do DOM, validação de formulários e persistência de dados no navegador.
- Aplicar boas práticas de organização de código front-end (separação entre HTML, CSS e JS), responsividade para dispositivos móveis/desktop e versionamento organizado com Git.

## Motivo do Projeto

O projeto nasceu do interesse em explorar na prática os conceitos fundamentais de comércio eletrônico e delivery no front-end — desde a exibição e filtragem dinâmica do catálogo até a customização de pedidos, cálculo de entrega por região, simulação de pagamento via PIX e atualização em tempo real da interface.

## Como Executar o Projeto

1. Clonar este repositório:git clone [https://github.com/blacksafira05-prog/Bah-Burguer.git](https://github.com/blacksafira05-prog/Bah-Burguer.git)
cd Bah-Burguer

2. Acesse o site online clicando aqui: https://blacksafira05-prog.github.io/Bah-Burguer/

Autores:
Marley Renan

Rafael Romero
EOF
