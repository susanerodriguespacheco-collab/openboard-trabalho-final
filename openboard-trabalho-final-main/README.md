# OpenBoard

Grupo: Susane Rodrigues Pacheco e Filipi Dos Santos Florentino

## Melhorias de design
- **Nova paleta de cores**: cor principal índigo, definida em variáveis CSS (`:root`) e usada em botões, links, filtros e destaques.
- **Topo da Home animado**: fundo em degradê com bolhas que se movem devagar, título em degradê e entrada suave do texto e dos botões.
- **Ícone da vaga colorido**: quadrado arredondado com fundo pastel e a primeira letra da empresa na cor forte do mesmo tom. A letra e a cor são calculadas a partir do nome da empresa, e a mesma empresa sempre recebe a mesma cor. Na página de detalhes, o ícone aparece maior.
- **Cards de vaga**: borda, sombra e leve elevação ao passar o mouse. Os cards entram na tela um após o outro, e as informações aparecem em etiquetas, com o salário destacado em verde.
- **Etiquetas por área**: Engenharia, Design e Gestão têm cores diferentes, para identificar a área de relance.
- **Faixa da newsletter**: bloco em degradê com cantos arredondados.
- **Depoimentos**: aspas grandes, iniciais coloridas de cada pessoa e leve elevação ao passar o mouse.
- **Login e cadastro**: fundo em degradê e cartão com sombra.
- **Footer escuro** e **header translúcido** com desfoque.
- **Acessibilidade**: quem configurou o sistema para reduzir movimento não vê as animações (`prefers-reduced-motion`).
- **Cards de vaga**: borda, sombra e leve elevação ao passar o mouse. As informações aparecem em etiquetas, com o salário destacado em verde.
- **Painel de filtros**: fica em uma caixa própria e acompanha a rolagem da página.
- **Empty State**: caixa com borda tracejada, ícone animado, título "Nenhuma vaga encontrada" e um botão para limpar os filtros.
- **Página de detalhes**: cabeçalho com ícone grande e um quadro com salário, tipo, área, modelo e localização, que se ajusta ao tamanho da tela.
- **Faixa da newsletter**: bloco em degradê com cantos arredondados.
- **Depoimentos**: cartões que se ajustam ao tamanho da tela, com aspas grandes, a inicial colorida de cada pessoa e leve elevação ao passar o mouse.
- **Login e cadastro**: formulário centralizado em um cartão com sombra, sobre fundo em degradê.
- **Formulários**: foco visível nos campos, mensagens de erro e sucesso coloridas e campos em duas colunas (uma no celular).
- **Footer escuro** e **header translúcido**, fixo no topo durante a rolagem.
- **Espaçamentos da Home**: largura máxima do conteúdo e espaçamentos padronizados.
- **Responsividade**: header, cards, filtros, detalhes e formulário revisados para celular.
- **Acessibilidade**: quem configurou o sistema para reduzir movimento não vê as animações (`prefers-reduced-motion`).
- **CSS**: corrigidos erros que existiam (`border-radius: 1px sold`, `8 px`).

## Melhorias de funcionalidade
- **Faixa de números na Home**: mostra quantas vagas, empresas, vagas remotas e estados existem. É calculada a partir da lista de vagas com `Set` e `.filter()`, então se atualiza sozinha quando entram vagas novas.
- **Botão "Ver vagas"**: no topo da Home, leva direto para a lista de vagas.
- **Tela de cadastro (`/cadastro`)**: formulário com nome, e-mail, senha e confirmação de senha. Valida os campos vazios, o e-mail, o tamanho mínimo da senha (6 caracteres) e se as duas senhas são iguais. Se estiver tudo certo, chama a função vazia `cadastrar()`, mostra uma mensagem de sucesso e volta para o login. O Login tem o link "Cadastre-se", e o Cadastro tem o link "Entrar".
- **Entrar e Sair**: ao entrar, o e-mail fica guardado no navegador (`localStorage`). Assim, o Header troca o link "Entrar" por "Sair", que apaga esse dado e volta para o login.
- **Vagas publicadas aparecem na lista**: além de chamar a função vazia `salvar()` (o lugar do envio ao servidor), a vaga publicada fica guardada no navegador (`localStorage`) e entra no topo da lista, com id novo e publicação "agora". Depois da mensagem de sucesso, o site volta sozinho para a Home.
- **Próxima vaga / Vaga anterior**: botões na página de detalhes para navegar entre as vagas sem voltar para a lista.
- **Busca por texto**: campo que procura por cargo ou empresa e funciona junto com os filtros (AND). O contador e o Empty State também consideram a busca.
- **Faixa de números na Home**: mostra quantas vagas, empresas, vagas remotas e estados existem. É calculada a partir da lista de vagas com `Set` e `.filter()`, então se atualiza sozinha quando entram vagas novas.
- **Botão "Ver vagas"**: no topo da Home, leva direto para a lista de vagas.
- **Filtros no celular**: antes os filtros sumiam no celular (`display: none`). Agora abrem pelo botão "Mostrar filtros", que mostra quantos filtros estão marcados.
- **Limpar filtros pelo Empty State**: o botão volta para a lista completa com um clique.
- **Campos com erro destacados**: em Publicar vaga, os campos vazios ficam com borda vermelha, além da mensagem de erro.
- **Selects ligados aos filtros**: Tipo, Área e Localização no formulário usam a mesma lista dos filtros (`src/data/filtros.js`). Assim, toda vaga publicada pode ser filtrada.
- **Navegação**: os links do Header e do Footer e todos os botões "Publicar Vaga" levam às páginas certas. A página 404 e a de vaga inexistente têm botão para voltar às vagas.
- **Newsletter**: corrigido o erro `setSucess`, que quebrava a página quando o e-mail ficava vazio. Agora o e-mail também é validado.

## Como rodar
```bash
npm install
npm run dev
```

## Rotas
- `/` Login
- `/cadastro` Cadastro
- `/home` Lista de vagas com filtros
- `/vaga/:id` Detalhes da vaga (ex.: `/vaga/3`)
- `/publicar` Publicar vaga
- qualquer outra: Página 404

## Como funcionam os filtros
Dentro do mesmo grupo vale **OR** (`includes`) e entre grupos diferentes vale **AND** (`every`). O contador "X vagas" usa o tamanho da lista filtrada.
