# D'HOMEM — protótipo da loja (apresentação pessoal)

Protótipo funcional montado pelo **Alisson Lira** em 13/12/2026 pra apresentar
pessoalmente à D'HOMEM (@dhomemcz), moda masculina com marcas exclusivas na
Av. Padre Rolim, 92, Cajazeiras-PB. A ideia que ele pediu: **não é só um site
de vendas — é a exposição do produto, com o cliente se sentindo dentro da
loja.** E, no pacote maior, um **provador virtual por IA**: o cliente monta o
kit no carrinho (ex.: camisa + calça), envia uma foto de corpo inteiro e
recebe a foto dele vestindo as peças.

> **Este protótipo não está publicado online.** É um site estático, sem
> build, feito pra abrir no celular/computador e demonstrar a experiência.

## O que tem aqui

- **Entrada editorial (a vitrine):** branco editorial clean, título grande
  com a frase real da loja — “Seu fim de ano merece um novo estilo.” — ao
  lado de foto ilustrativa de loja de moda masculina. Só o nome **D'HOMEM**
  por escrito, em tipografia elegante espaçada, sem símbolo (topo, rodapé
  e área da loja).
- **Passeio pela loja:** vitrine → araras → provador → balcão, em cartões
  arrastáveis com fotos ilustrativas. Na versão final, cada ambiente vira
  foto real da loja.
- **Marcas:** Calvin Klein, Tommy Hilfiger, Oficina, Reserva, Richards e
  Ogochi. Tocar numa marca filtra a coleção.
- **Coleção exposta:** 9 peças **de exemplo, claramente ilustrativas**
  (fotos reais de banco de imagens livre — Unsplash/Pexels —, selo “Exemplo
  ilustrativo”, sem preço inventado — “consultar no WhatsApp”), com filtro
  por categoria e marca e escolha de tamanho (P/M/G/GG). Nenhuma pessoa das
  fotos é cliente/modelo da loja e nenhuma peça é do estoque real.
- **Kit (carrinho) funcional:** adicionar peças, mudar quantidade, remover,
  ver o kit montado (fica salvo no navegador) e **enviar o pedido pronto no
  WhatsApp da loja** (wa.me/5583991570851), com peças e tamanhos na mensagem.
  Sem pagamento online: quem fecha a venda é a loja, na conversa.
- **Provador virtual (demonstração):** do kit, o botão “Provar o kit com IA”
  abre o fluxo completo — upload da foto de corpo inteiro com prévia, tela de
  processamento elegante e resultado. **O resultado desta demonstração é uma
  composição estilizada da foto do cliente com as peças do kit ao redor, com
  o selo “Demonstração do provador” — nenhuma IA real edita a foto aqui, e a
  interface diz isso.** A foto fica só na memória do aparelho: não é enviada
  pra servidor nenhum nem salva. Tem até kit de exemplo (camisa + calça) pra
  testar sem montar o kit antes.
- **Vitrine viva (novidades):** feed rolável com 4 postagens de exemplo
  ilustrativas, curtir e comentar. Na página pública o cliente **só
  visualiza** — quem posta é a loja, na área separada dela (ver abaixo),
  igual ao padrão da página da Graziela. Postagens e interações ficam
  salvas no navegador (localStorage).
- **Sobre/visite:** endereço, WhatsApp, telefone público (83) 99962-9107,
  Instagram @dhomemcz e espaço pro horário (a loja passa, o Alisson coloca).
- Botão de WhatsApp flutuante, barra do kit, crédito “Página criada por
  Alisson Lira” (alissonlira.com.br) e textos na voz do Alisson falando
  direto com o dono da loja.

## Admin separado do visitante (padrão do Alisson, 13/12/2026)

Em todas as páginas, a área de quem administra fica **separada** da página
que o visitante vê. Na D'HOMEM:

- **Página pública (`index.html`):** o cliente só visualiza — coleção e
  filtros, kit/carrinho, provador demonstrativo, vitrine com curtir/comentar
  e WhatsApp. Não tem login, painel de postar, senha nem botão de excluir,
  nem mesmo se a sessão da loja estiver ativa naquele aparelho.
- **Área da loja (`admin.html`):** endereço direto, **sem link na página
  pública** e com `<meta name="robots" content="noindex, nofollow">`. É lá
  que a loja entra e encontra o **resumo da loja** (dashboard: peças
  cadastradas/ativas, estoque total, alertas de estoque baixo/esgotado e
  postagens na vitrine), o **cadastro de peças e estoque** (CRUD com busca
  e filtros por categoria/status, tamanhos, estoque com alerta em 2 ou
  menos, preço opcional sem inventar valor das peças reais, status
  ativa/esgotada/oculta e foto por upload ou URL — padrão adaptado do
  painel da SL Presents), além de postar foto + legenda na vitrine (com
  redução da imagem no navegador), ver a prévia do feed e excluir as
  próprias postagens. Peças cadastradas/alteradas no painel refletem na
  coleção pública neste aparelho (localStorage `dhomem-pecas-v1`): ativa
  aparece, oculta sai, esgotada fica sem botão de compra.
  Reaproveita o mesmo CSS e as mesmas chaves de localStorage da pública
  (`dhomem-vitrine-posts-v1`, `dhomem-vitrine-interacoes-v1`,
  `dhomem-vitrine-logado`), então o que a loja posta aparece na página do
  cliente na hora — neste aparelho, enquanto é demonstração.

### Endereço e login de demonstração

- **Endereço do admin:** `admin.html`, ao lado do `index.html`
  (local: `http://localhost:8000/admin.html`; publicado, é o mesmo caminho
  `/admin.html` no domínio da página).
- **Login de demonstração:** entregue pessoalmente pelo Alisson ao cliente
  (não fica registrado neste repositório público). É só demonstração:
postagens, curtidas, comentários e o kit ficam no **navegador do aparelho**
onde foram feitos (localStorage). Não é login seguro nem compartilhado —
na versão real, login no servidor, só da loja.

## Como rodar

É HTML/CSS/JS puro, sem build. As fotos ilustrativas vão embutidas em
`assets/js/fotos.js` (data URI), então a página funciona offline e em
qualquer hospedagem estática; só as fontes do Google são opcionais, com
reserva do sistema:

```bash
cd dhomem-landing
python3 -m http.server 8000
# página do cliente: http://localhost:8000
# área da loja:      http://localhost:8000/admin.html
```

Ou abra o `index.html` direto no navegador — servir por HTTP é o jeito mais
fiel ao site publicado.

## O que é simulação (pra não prometer o que não é)

| Parte | Nesta demonstração | Na versão real |
| --- | --- | --- |
| Peças da coleção | Fotos ilustrativas de banco livre, sem preço | Fotos reais do estoque, preço, tamanhos, disponibilidade |
| Ambientes da loja | Fotos ilustrativas de banco livre | Fotos da vitrine, araras, provador e balcão |
| Provador | Composição estilizada no navegador, selo de demonstração | IA edita a foto vestindo as peças (backend + API de imagem) |
| Vitrine viva | localStorage do aparelho, login demo só no `admin.html` | Login real da loja, API + banco, fotos em storage |
| Kit/pedido | Mensagem pronta pro WhatsApp | Igual, podendo gravar o pedido num backend antes |

## O que falta pra produção

1. **Conteúdo real:** fotos das peças e da loja, preços, tamanhos em estoque,
   horários e o texto “sobre” revisado com o dono.
2. **Backend da vitrine e do kit:** API (ex.: Flask ou Node, no padrão do
   painel da SL Presents) com banco de dados, login real só da loja e
   armazenamento de imagens (ex.: Supabase Storage/Cloudinary). Pontos de
   troca comentados em `assets/js/vitrine.js`, `assets/js/admin.js` e
   `assets/js/carrinho.js`. O padrão admin separado do visitante se mantém:
   a página pública continua só leitura.
3. **Provador com IA de verdade (pacote maior):** backend que recebe a foto e
   o kit, chama a API de edição de imagem escolhida e devolve o resultado —
   a chave da API fica **só no servidor**, nunca no navegador. O ponto de
   troca é a função `gerarResultadoComIA()` em `assets/js/provador.js`,
   comentada com o desenho da chamada. Antes de vender, fechar:
   - **custo por prova gerada** e limite de provas por cliente (cada geração
     custa na API; sem limite, a conta estoura);
   - **privacidade/LGPD:** consentimento claro antes do envio, foto usada só
     pra gerar a prova, exclusão da original e do resultado depois do prazo
     combinado, e nada de usar a foto pra outra coisa;
   - **qualidade das fotos das peças** (fundo limpo e peça bem fotografada
     melhoram muito o resultado da IA) e foto do cliente de corpo inteiro,
     de frente, com boa luz;
   - **expectativa honesta:** o resultado é uma prévia pra ajudar a decidir,
     não garantia de caimento — deixar isso escrito na tela.
4. **Domínio e publicação:** hospedagem estática (Netlify/GitHub Pages/Render)
   pro front; o backend do provador/vitrine pede um serviço próprio.
5. **Preço do pacote maior:** a página com vitrine viva entra na oferta de
   fim de ano; o provador com IA é um pacote maior, precificado à parte
   (desenvolvimento + custo recorrente das gerações).

## Estrutura

```
index.html                  página pública do cliente (só visualiza)
admin.html                  área da loja, endereço direto, noindex, sem link na pública
assets/css/style.css        visual clean editorial (mobile-first), compartilhado
assets/js/fotos.js          fotos ilustrativas embutidas (data URI, banco livre)
assets/js/produtos.js       peças de exemplo, marcas, filtros, coleção
assets/js/carrinho.js       kit: adicionar, quantidade, remover, WhatsApp
assets/js/provador.js       provador demonstrativo + ponto de troca pra IA real
assets/js/vitrine.js        vitrine viva pública: só leitura, curtir e comentar
assets/js/admin.js          área da loja: login demo, postar, prévia, excluir
assets/js/estoque.js        resumo (dashboard) + cadastro de peças/estoque do admin
README.md                   este arquivo
```

## Central de novidades do painel

O sino no topo do `admin.html` mostra as melhorias para o dono do negócio, com selo de não lidas (estado guardado no navegador). Para anunciar uma melhoria nova, adicione um item no topo da lista `novidades` em `assets/js/novidades.js`, com um `id` novo e único, data, título, texto simples e `comoUsar`. O selo acende sozinho para quem ainda não viu.

## Origem das fotos ilustrativas (14/12/2026)

Fotos reais de moda masculina/loja, de bancos de imagens livres (licenças
gratuitas do Unsplash e do Pexels), recortadas e embutidas em
`assets/js/fotos.js`. São ilustrações do protótipo — na versão final entram
as fotos reais da D'HOMEM.

- **Unsplash** (`images.unsplash.com/photo-<id>`): hero
  `1441984904996-e0b6ba687e04`, visite `1441986300917-64674bd600d8`,
  arara da vitrine `1489987707025-afc232f7ea0f`, provador
  `1610652492500-ded49ceeb378`, balcão `1556742049-0cfed4f6a45d`, avatar
  `1558769132-cb1aea458c5e`, camisa branca `1621072156002-e2fccdc0b176`,
  camiseta preta `1618354691373-d851c5c3a990`, calça areia
  `1473966968600-fa801b869a1a`, blazer preto `1617127365659-c47fa864d8bc`,
  conjunto marinho `1617137968427-85924c800a22`.
- **Pexels** (`images.pexels.com/photos/<id>/`): cabides das araras `996329`,
  camisa areia `5176881`, polo marinho `18224913`, jeans dobrados `4210863`,
  bermuda bege `18277113` (recorte só da bermuda).


## Coleção com peças reais (14/12/2026)

A coleção lista as peças reais da loja (polo Richards em 4 cores, bonés e chinelos Calvin Klein/Ogochi, Oxford Reserva, mocassim Donovan), sem seção de rede social: a página é só a loja online, no padrão de cores original aprovado (branco editorial, azul-marinho e dourado, sem tema escuro). Fotos de palco ainda ilustrativas onde indicado e acessórios em palco tipográfico. Novidade sinalizada na central de notificações do painel.


## Loja completa (15/12/2026)
Recursos espelhando Nuvemshop/Shopify, sem mensalidade, em `assets/js/loja-plus.js` (identidade intacta):
cupom de primeira compra `DHOMEM10` (10%, código/desconto editáveis no painel em "Cupom, troca e entrega"; desconto calculado na sacola quando há preço, senão registrado e escrito na mensagem do WhatsApp), "complete o look" na sacola, recuperação de sacola salva no aparelho (continuar/lembrete WhatsApp), busca rápida, filtro por tamanho (além do de categoria já existente), favoritos, ordenação e selos de troca fácil/entrega editáveis no painel. Configuração e favoritos ficam no navegador do aparelho (demonstração).
