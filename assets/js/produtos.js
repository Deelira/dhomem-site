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
    { id: "polo-richards", fotoId: "polo-marinho", nome: "Polo Richards com friso único", marca: "Richards", categoria: "Polos & camisetas", cor: "Amarelo claro, azul-marinho, branco pérola e bege claro", descricao: "Da coleção de fim de ano, disponível em 4 cores." },
    { id: "camisa-oxford-reserva", fotoId: "camisa-social-branca", nome: "Camisa manga longa Oxford", marca: "Reserva", categoria: "Camisas", cor: "Consultar cores na loja", descricao: "A Oxford Reserva pra elevar o estilo." },
    { id: "camisa-manga-curta-ck", fotoId: "camisa-linho-areia", nome: "Camisa manga curta", marca: "Calvin Klein", categoria: "Camisas", cor: "Consultar cores na loja", descricao: "Camisas manga curta Calvin Klein e Ogochi, direto da sua arara." },
    { id: "camiseta-basica-ck", fotoId: "camiseta-preta", nome: "Camisa básica premium", marca: "Calvin Klein", categoria: "Polos & camisetas", cor: "Consultar cores na loja", descricao: "Básica premium Calvin Klein, exclusividade que você já anuncia." },
    { id: "calca-ck-reta", fotoId: "calca-chino-areia", nome: "Calça Calvin Klein modelagem reta", marca: "Calvin Klein", categoria: "Calças & bermudas", cor: "Consultar cores na loja", descricao: "Cintura média e caimento reto." },
    { id: "jeans-social-ck", fotoId: "calca-jeans-azul", nome: "Calça jeans e social", marca: "Calvin Klein", categoria: "Calças & bermudas", cor: "Consultar cores na loja", descricao: "Jeans e social Calvin Klein pra montar o look completo." },
    { id: "look-ck-completo", fotoId: "blazer-preto", nome: "Look Calvin Klein completo", marca: "Calvin Klein", categoria: "Alfaiataria", cor: "Camisa, calça e tênis", descricao: "Elegância e sofisticação num look só." },
    { id: "looks-oficina-ogochi", fotoId: "conjunto-ogochi", nome: "Proposta de look completo", marca: "Oficina", categoria: "Alfaiataria", cor: "Consultar na loja", descricao: "Calvin Klein, Oficina e Ogochi nas propostas de look completo." },
    { id: "bermuda-fim-de-ano", fotoId: "conjunto-ogochi", nome: "Novidades de fim de ano", marca: "Richards", categoria: "Calças & bermudas", cor: "Consultar na loja", descricao: "As novidades de fim de ano que unem elegância e autenticidade." },
    { id: "bone-ck-ogochi", semFoto: true, nome: "Boné Calvin Klein e Ogochi", marca: "Ogochi", categoria: "Calçados & acessórios", cor: "Consultar cores na loja", descricao: "O acessório pra completar o visual e surpreender no presente.", tamanhos: ["Único"] },
    { id: "chinelo-ck-ogochi", semFoto: true, nome: "Chinelo Calvin Klein e Ogochi", marca: "Calvin Klein", categoria: "Calçados & acessórios", cor: "Consultar cores na loja", descricao: "Numerações do 37/38 ao 43/44.", tamanhos: ["37/38", "39/40", "41/42", "43/44"] },
    { id: "mocassim-donovan", semFoto: true, nome: "Mocassim Donovan em couro camurça", marca: "Richards", categoria: "Calçados & acessórios", cor: "Consultar cores na loja", descricao: "O Donovan em couro camurça, clássico da Richards.", tamanhos: ["Consultar numeração"] }
  ];

  /* ---------- peças do cadastro da loja (admin) ----------
     O painel (admin.html + estoque.js) salva as peças no
     localStorage deste aparelho. Aqui a coleção pública lê o
     mesmo cadastro: peça nova ativa entra na coleção, oculta
     sai, esgotada aparece sem botão de compra e preço
     preenchido é mostrado. Sem cadastro salvo, nada muda. */
  function lerCadastroAdmin() {
    try {
      var pecas = JSON.parse(localStorage.getItem("dhomem-pecas-v1"));
      var excluidas = JSON.parse(localStorage.getItem("dhomem-pecas-v1-excluidas") || "[]");
      return { pecas: Array.isArray(pecas) ? pecas : null, excluidas: Array.isArray(excluidas) ? excluidas.map(String) : [] };
    } catch (e) { return { pecas: null, excluidas: [] }; }
  }
  (function aplicarCadastroAdmin() {
    var cadastro = lerCadastroAdmin();
    if (!cadastro.pecas) return;
    var porId = {};
    cadastro.pecas.forEach(function (p) { porId[String(p.id)] = p; });
    PRODUTOS = PRODUTOS.filter(function (p) {
      var reg = porId[p.id];
      return cadastro.excluidas.indexOf(p.id) < 0 && !(reg && reg.status === "oculto");
    }).map(function (p) {
      var reg = porId[p.id];
      if (!reg) return p;
      var copia = Object.assign({}, p, {
        nome: reg.nome || p.nome,
        marca: reg.marca || p.marca,
        categoria: reg.categoria || p.categoria,
        tamanhos: reg.tamanhos && reg.tamanhos.length ? reg.tamanhos : p.tamanhos,
        preco: reg.preco == null ? null : Number(reg.preco),
        estoque: reg.estoque == null ? null : Number(reg.estoque),
        status: reg.status || "ativo"
      });
      if (reg.foto) { copia.foto = reg.foto; copia.semFoto = false; }
      return copia;
    });
    cadastro.pecas.forEach(function (reg) {
      if (reg.daColecao || reg.status === "oculto") return;
      PRODUTOS.unshift({
        id: String(reg.id),
        foto: reg.foto || "",
        semFoto: !reg.foto,
        nome: reg.nome || "Peça da loja",
        marca: reg.marca || "D'HOMEM",
        categoria: reg.categoria || "Novidades",
        cor: "Consultar cores na loja",
        descricao: "Peça cadastrada pela loja. Chama no WhatsApp pra conferir de perto.",
        tamanhos: reg.tamanhos && reg.tamanhos.length ? reg.tamanhos : ["P", "M", "G", "GG"],
        preco: reg.preco == null ? null : Number(reg.preco),
        estoque: reg.estoque == null ? null : Number(reg.estoque),
        status: reg.status || "ativo"
      });
    });
    PRODUTOS.forEach(function (p) {
      if (CATEGORIAS.indexOf(p.categoria) < 0) CATEGORIAS.push(p.categoria);
      if (p.marca && MARCAS.indexOf(p.marca) < 0) MARCAS.push(p.marca);
    });
  })();
  function pecaEsgotada(p) { return p.status === "esgotado" || p.estoque === 0; }
  function formatarPreco(v) {
    return "R$ " + Number(v).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  /* Foto cadastrada pela loja vale em toda a página (coleção, kit, provador). */
  (function () {
    var fotoOriginal = window.DHOMEM.fotoProduto;
    window.DHOMEM.fotoProduto = function (produto, classe) {
      if (produto && produto.foto) {
        return '<img class="' + (classe || "produto-foto") + '" src="' + String(produto.foto).replace(/"/g, "&quot;") +
          '" alt="Foto da peça: ' + String(produto.nome || "").replace(/"/g, "&quot;") + '" loading="lazy">';
      }
      return fotoOriginal ? fotoOriginal(produto, classe) : "";
    };
  })();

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
        '<span class="selo-exemplo">' + (pecaEsgotada(p) ? "Esgotado" : "Peça real da loja") + '</span>' +
        (p.semFoto
          ? '<div class="produto-tipografico"><span>// ' + p.marca + '</span><strong>' + p.nome + '</strong><small>Consultar no WhatsApp</small></div>'
          : window.DHOMEM.fotoProduto(p, "produto-foto")) +
      "</div>" +
      '<div class="produto-info">' +
        '<p class="produto-marca">' + p.marca + " · " + p.categoria + "</p>" +
        "<h3>" + p.nome + "</h3>" +
        '<p class="produto-cor">' + p.cor + "</p>" +
        '<p class="produto-desc">' + p.descricao + "</p>" +
        '<p class="produto-preco">' + (p.preco != null && !isNaN(p.preco) ? formatarPreco(p.preco) : "Consultar no WhatsApp") + '</p>' +
        '<div class="produto-tamanhos" role="group" aria-label="Tamanho de ' + p.nome + '">' + tamanhos + "</div>" +
        '<div class="produto-acoes"><button class="btn btn-dourado produto-adicionar" type="button" data-adicionar="' + p.id + '"' + (pecaEsgotada(p) ? " disabled" : "") + '>' + (pecaEsgotada(p) ? "Esgotado no momento" : "Adicionar ao kit") + '</button></div>' +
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
