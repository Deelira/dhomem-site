/* ============================================================
   D'HOMEM — coleção exposta (protótipo que montei pra você)

   As peças abaixo são EXEMPLOS ILUSTRATIVOS com fotos reais de
   banco de imagens livre (ver assets/js/fotos.js), pra você
   testar o passeio sentindo o clima de loja de verdade. Na
   versão final, cada peça vira a foto real do seu estoque, com
   preço, tamanhos e disponibilidade — o ponto de troca é esta
   lista PRODUTOS (ou uma API do seu estoque).
   ============================================================ */

(function () {
  "use strict";

  window.DHOMEM = window.DHOMEM || {};

  var MARCAS = ["Calvin Klein", "Tommy Hilfiger", "Oficina", "Reserva", "Richards", "Ogochi"];
  var CATEGORIAS = ["Camisas", "Polos & camisetas", "Calças & bermudas", "Alfaiataria", "Calçados & acessórios"];

  var PRODUTOS = [
    { id: "polo-richards", fotoId: "polo-marinho", nome: "Polo Richards com friso único", marca: "Richards", categoria: "Polos & camisetas", cor: "Amarelo claro, azul-marinho, branco pérola e bege claro", descricao: "Da coleção de fim de ano do seu Instagram, disponível em 4 cores.", post: "https://www.instagram.com/p/Dgug28HpUom/" },
    { id: "camisa-oxford-reserva", fotoId: "camisa-social-branca", nome: "Camisa manga longa Oxford", marca: "Reserva", categoria: "Camisas", cor: "Consultar cores na loja", descricao: "A Oxford Reserva que você apresentou no Instagram pra elevar o estilo.", post: "https://www.instagram.com/p/Dfm8bFLIBqY/" },
    { id: "camisa-manga-curta-ck", fotoId: "camisa-linho-areia", nome: "Camisa manga curta", marca: "Calvin Klein", categoria: "Camisas", cor: "Consultar cores na loja", descricao: "Camisas manga curta Calvin Klein e Ogochi, direto da sua arara.", post: "https://www.instagram.com/p/DexCeL5IOdr/" },
    { id: "camiseta-basica-ck", fotoId: "camiseta-preta", nome: "Camisa básica premium", marca: "Calvin Klein", categoria: "Polos & camisetas", cor: "Consultar cores na loja", descricao: "Básica premium Calvin Klein, exclusividade que você já anuncia.", post: "https://www.instagram.com/p/DcTSmdSEaAy/" },
    { id: "calca-ck-reta", fotoId: "calca-chino-areia", nome: "Calça Calvin Klein modelagem reta", marca: "Calvin Klein", categoria: "Calças & bermudas", cor: "Consultar cores na loja", descricao: "Cintura média e caimento reto, como você mostrou no post oficial.", post: "https://www.instagram.com/p/Ddjse8cFHeP/" },
    { id: "jeans-social-ck", fotoId: "calca-jeans-azul", nome: "Calça jeans e social", marca: "Calvin Klein", categoria: "Calças & bermudas", cor: "Consultar cores na loja", descricao: "Jeans e social Calvin Klein pra montar o look completo.", post: "https://www.instagram.com/p/DdXAft3lJQQ/" },
    { id: "look-ck-completo", fotoId: "blazer-preto", nome: "Look Calvin Klein completo", marca: "Calvin Klein", categoria: "Alfaiataria", cor: "Camisa, calça e tênis", descricao: "A combinação que você publicou: elegância e sofisticação num look só.", post: "https://www.instagram.com/p/DfCad2PEWV_/" },
    { id: "looks-oficina-ogochi", fotoId: "conjunto-ogochi", nome: "Proposta de look completo", marca: "Oficina", categoria: "Alfaiataria", cor: "Consultar na loja", descricao: "Calvin Klein, Oficina e Ogochi nas propostas que você já apresenta.", post: "https://www.instagram.com/p/DdGzHgkkfum/" },
    { id: "bermuda-fim-de-ano", fotoId: "conjunto-ogochi", nome: "Novidades de fim de ano", marca: "Richards", categoria: "Calças & bermudas", cor: "Consultar na loja", descricao: "As novidades de fim de ano que unem elegância e autenticidade.", post: "https://www.instagram.com/p/Dgsix78JTaU/" },
    { id: "bone-ck-ogochi", semFoto: true, nome: "Boné Calvin Klein e Ogochi", marca: "Ogochi", categoria: "Calçados & acessórios", cor: "Consultar cores na loja", descricao: "O acessório pra completar o visual e surpreender no presente.", tamanhos: ["Único"], post: "https://www.instagram.com/p/DgzsEa8JXgm/" },
    { id: "chinelo-ck-ogochi", semFoto: true, nome: "Chinelo Calvin Klein e Ogochi", marca: "Calvin Klein", categoria: "Calçados & acessórios", cor: "Consultar cores na loja", descricao: "Numerações do 37/38 ao 43/44, como está no post oficial.", tamanhos: ["37/38", "39/40", "41/42", "43/44"], post: "https://www.instagram.com/p/DgxHPgiJUu1/" },
    { id: "mocassim-donovan", semFoto: true, nome: "Mocassim Donovan em couro camurça", marca: "Richards", categoria: "Calçados & acessórios", cor: "Consultar cores na loja", descricao: "O Donovan em couro camurça que você apresentou na vitrine oficial.", tamanhos: ["Consultar numeração"], post: "https://www.instagram.com/p/DfhdBSYoH3p/" }
  ];

  window.DHOMEM.produtos = PRODUTOS;
  window.DHOMEM.marcas = MARCAS;
  window.DHOMEM.produtoPorId = function (id) {
    return PRODUTOS.filter(function (p) { return p.id === id; })[0] || null;
  };

  /* ---------- avisos rápidos ---------- */
  var toastTimer = null;
  window.DHOMEM.toast = function (mensagem) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = mensagem;
    el.hidden = false;
    el.classList.add("toast-visivel");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("toast-visivel");
      el.hidden = true;
    }, 3200);
  };

  /* ---------- fotos ilustrativas: hero, ambientes e visite ---------- */
  var heroFoto = document.getElementById("heroFoto");
  if (heroFoto) heroFoto.innerHTML = window.DHOMEM.fotoAmbiente("hero", "hero-foto-img", "Foto ilustrativa de loja de moda masculina");
  var visiteFoto = document.getElementById("visiteFoto");
  if (visiteFoto) visiteFoto.innerHTML = window.DHOMEM.fotoAmbiente("visite", "visite-foto-img", "Foto ilustrativa do interior de uma loja de roupas");
  document.querySelectorAll("[data-arte]").forEach(function (el) {
    el.innerHTML = window.DHOMEM.fotoAmbiente("amb-" + el.getAttribute("data-arte"), "ambiente-foto", "");
  });

  /* ---------- cartões das marcas ---------- */
  var marcasGrade = document.getElementById("marcasGrade");
  if (marcasGrade) {
    marcasGrade.innerHTML = MARCAS.map(function (marca) {
      var qtd = PRODUTOS.filter(function (p) { return p.marca === marca; }).length;
      return '<button class="marca-cartao" type="button" data-marca="' + marca + '">' +
        '<span class="marca-nome">' + marca + "</span>" +
        '<span class="marca-nota">' + (qtd ? qtd + (qtd === 1 ? " peça da vitrine" : " peças da vitrine") : "na sua arara") + " · ver na coleção</span>" +
        "</button>";
    }).join("");
  }

  /* ---------- filtros + coleção ---------- */
  var filtroCategoria = "Todas";
  var filtroMarca = "Todas";
  var grade = document.getElementById("colecaoGrade");
  var contagem = document.getElementById("colecaoContagem");
  var vazia = document.getElementById("colecaoVazia");

  function botoesFiltro(containerId, opcoes, atual, aoClicar) {
    var box = document.getElementById(containerId);
    if (!box) return;
    box.innerHTML = opcoes.map(function (op) {
      return '<button type="button" class="filtro' + (op === atual ? " filtro-ativo" : "") + '" data-valor="' + op + '" aria-pressed="' + (op === atual) + '">' + op + "</button>";
    }).join("");
    box.querySelectorAll(".filtro").forEach(function (btn) {
      btn.addEventListener("click", function () { aoClicar(btn.getAttribute("data-valor")); });
    });
  }

  function desenharFiltros() {
    botoesFiltro("filtrosCategoria", ["Todas"].concat(CATEGORIAS), filtroCategoria, function (v) {
      filtroCategoria = v; desenharFiltros(); desenharColecao();
    });
    botoesFiltro("filtrosMarca", ["Todas"].concat(MARCAS), filtroMarca, function (v) {
      filtroMarca = v; desenharFiltros(); desenharColecao();
    });
  }

  function cartaoProduto(p) {
    var opcoes = p.tamanhos || ["P", "M", "G", "GG"];
    var padrao = opcoes.indexOf("M") >= 0 ? "M" : opcoes[0];
    var tamanhos = opcoes.map(function (t) {
      return '<button type="button" class="tamanho' + (t === padrao ? " tamanho-ativo" : "") + '" data-tamanho="' + t + '" aria-pressed="' + (t === padrao) + '">' + t + "</button>";
    }).join("");
    return '<article class="produto" data-id="' + p.id + '">' +
      '<div class="produto-palco">' +
        '<span class="selo-exemplo">Peça real do Instagram</span>' +
        (p.semFoto
          ? '<div class="produto-tipografico"><span>// ' + p.marca + '</span><strong>' + p.nome + '</strong><small>Foto oficial no post do @dhomemcz</small></div>'
          : window.DHOMEM.fotoProduto(p, "produto-foto")) +
      "</div>" +
      '<div class="produto-info">' +
        '<p class="produto-marca">' + p.marca + " · " + p.categoria + "</p>" +
        "<h3>" + p.nome + "</h3>" +
        '<p class="produto-cor">' + p.cor + "</p>" +
        '<p class="produto-desc">' + p.descricao + "</p>" +
        '<p class="produto-preco">Consultar no WhatsApp</p>' +
        '<div class="produto-tamanhos" role="group" aria-label="Tamanho de ' + p.nome + '">' + tamanhos + "</div>" +
        '<div class="produto-acoes"><a class="btn btn-vidro produto-oficial" href="' + p.post + '" target="_blank" rel="noopener">Ver foto oficial</a>' +
        '<button class="btn btn-dourado produto-adicionar" type="button" data-adicionar="' + p.id + '">Adicionar ao kit</button></div>' +
      "</div></article>";
  }

  function desenharColecao() {
    if (!grade) return; /* área da loja (admin.html) reaproveita só as artes/toast */
    var lista = PRODUTOS.filter(function (p) {
      return (filtroCategoria === "Todas" || p.categoria === filtroCategoria) &&
             (filtroMarca === "Todas" || p.marca === filtroMarca);
    });
    grade.innerHTML = lista.map(cartaoProduto).join("");
    vazia.hidden = lista.length > 0;
    contagem.textContent = lista.length
      ? "Mostrando " + lista.length + (lista.length === 1 ? " peça da vitrine" : " peças da vitrine") +
        (filtroMarca !== "Todas" ? " da " + filtroMarca : "") +
        (filtroCategoria !== "Todas" ? " em " + filtroCategoria : "") + "."
      : "";

    grade.querySelectorAll(".produto").forEach(function (cartao) {
      cartao.querySelectorAll(".tamanho").forEach(function (btn) {
        btn.addEventListener("click", function () {
          cartao.querySelectorAll(".tamanho").forEach(function (b) {
            b.classList.toggle("tamanho-ativo", b === btn);
            b.setAttribute("aria-pressed", b === btn);
          });
        });
      });
    });
    grade.querySelectorAll("[data-adicionar]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var produto = window.DHOMEM.produtoPorId(btn.getAttribute("data-adicionar"));
        var cartao = btn.closest(".produto");
        var ativo = cartao ? cartao.querySelector(".tamanho-ativo") : null;
        var tamanho = ativo ? ativo.getAttribute("data-tamanho") : "M";
        if (produto && window.DHOMEM.adicionarAoKit) {
          window.DHOMEM.adicionarAoKit(produto, tamanho);
        }
      });
    });
  }

  if (marcasGrade) {
    marcasGrade.querySelectorAll("[data-marca]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        filtroMarca = btn.getAttribute("data-marca");
        filtroCategoria = "Todas";
        desenharFiltros();
        desenharColecao();
        document.getElementById("colecao").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* Espelho da seção do provador: começa com um kit de exemplo e
     passa a mostrar o kit real quando o cliente monta o dele. */
  window.DHOMEM.desenharEspelho = function (itens) {
    var box = document.getElementById("espelhoPecas");
    if (!box) return;
    var pecas = itens && itens.length
      ? itens.slice(0, 3).map(function (i) { return window.DHOMEM.produtoPorId(i.id); }).filter(Boolean)
      : [PRODUTOS[0], PRODUTOS[4]];
    box.innerHTML = pecas.map(function (p) {
      return '<div class="espelho-peca">' + window.DHOMEM.fotoProduto(p, "espelho-foto") + "</div>";
    }).join("");
  };

  desenharFiltros();
  desenharColecao();
  window.DHOMEM.desenharEspelho(null);
})();
