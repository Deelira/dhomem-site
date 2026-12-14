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

- **Entrada imersiva (a vitrine):** hero em azul-marinho/preto com dourado,
  arcos, araras, manequim e feixes de luz desenhados em SVG/CSS, com a frase
  real da loja: “Seu fim de ano merece um novo estilo.”
- **Passeio pela loja:** vitrine → araras → provador → balcão, em cartões
  arrastáveis. Na versão final, cada ambiente vira foto real da loja.
- **Marcas:** Calvin Klein, Tommy Hilfiger, Oficina, Reserva, Richards e
  Ogochi. Tocar numa marca filtra a coleção.
- **Coleção exposta:** 9 peças **de exemplo, claramente ilustrativas**
  (ilustrações SVG próprias, selo “Exemplo ilustrativo”, sem preço inventado
  — “consultar no WhatsApp”), com filtro por categoria e marca e escolha de
  tamanho (P/M/G/GG).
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
  que a loja entra, posta foto + legenda na vitrine (com redução da imagem
  no navegador), vê a prévia do feed e exclui as próprias postagens.
  Reaproveita o mesmo CSS e as mesmas chaves de localStorage da pública
  (`dhomem-vitrine-posts-v1`, `dhomem-vitrine-interacoes-v1`,
  `dhomem-vitrine-logado`), então o que a loja posta aparece na página do
  cliente na hora — neste aparelho, enquanto é demonstração.

Login de demonstração: entregue pessoalmente pelo Alisson ao cliente.

- **Endereço do admin:** `admin.html`, ao lado do `index.html`
  (local: `http://localhost:8000/admin.html`; publicado, é o mesmo caminho
  `/admin.html` no domínio da página).
- **Usuário:** `dhomem`
- **Senha:** `demo123`

O login está mostrado na própria tela do admin. É só demonstração:
postagens, curtidas, comentários e o kit ficam no **navegador do aparelho**
onde foram feitos (localStorage). Não é login seguro nem compartilhado —
na versão real, login no servidor, só da loja.

## Como rodar

É HTML/CSS/JS puro, sem build e sem dependência de foto externa (funciona
offline; só as fontes do Google são opcionais, com reserva do sistema):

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
| Peças da coleção | Ilustrações SVG de exemplo, sem preço | Fotos reais do estoque, preço, tamanhos, disponibilidade |
| Ambientes da loja | Desenhos nos tons da identidade | Fotos da vitrine, araras, provador e balcão |
| Provador | Composição estilizada no navegador, selo de demonstração | IA edita a foto vestindo as peças (backend + API de imagem) |
Login de demonstração: entregue pessoalmente pelo Alisson ao cliente.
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
assets/js/produtos.js       peças de exemplo (SVG), marcas, filtros, coleção
assets/js/carrinho.js       kit: adicionar, quantidade, remover, WhatsApp
assets/js/provador.js       provador demonstrativo + ponto de troca pra IA real
assets/js/vitrine.js        vitrine viva pública: só leitura, curtir e comentar
Login de demonstração: entregue pessoalmente pelo Alisson ao cliente.
README.md                   este arquivo
```

## Central de novidades do painel

O sino no topo do `admin.html` mostra as melhorias para o dono do negócio, com selo de não lidas (estado guardado no navegador). Para anunciar uma melhoria nova, adicione um item no topo da lista `novidades` em `assets/js/novidades.js`, com um `id` novo e único, data, título, texto simples e `comoUsar`. O selo acende sozinho para quem ainda não viu.
