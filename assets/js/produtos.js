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
  var CATEGORIAS = ["Camisas", "Polos & camisetas", "Calças & bermudas", "Alfaiataria"];

  var PRODUTOS = [
    { id: "camisa-social-branca", nome: "Camisa social manga longa", marca: "Calvin Klein", categoria: "Camisas", cor: "Branco", descricao: "A clássica que resolve o fim de ano: social, limpa e fácil de combinar." },
    { id: "camisa-linho-areia", nome: "Camisa areia manga longa", marca: "Oficina", categoria: "Camisas", cor: "Areia", descricao: "Leve pro calor de Cajazeiras, com caimento arrumado sem esforço." },
    { id: "polo-marinho", nome: "Polo piquet premium", marca: "Tommy Hilfiger", categoria: "Polos & camisetas", cor: "Azul-marinho", descricao: "A polo que vai do trabalho pro jantar sem trocar de roupa." },
    { id: "camiseta-preta", nome: "Camiseta premium gola careca", marca: "Reserva", categoria: "Polos & camisetas", cor: "Preto", descricao: "Básica do jeito certo: tecido encorpado e gola que não deforma." },
    { id: "calca-chino-areia", nome: "Calça chino slim", marca: "Oficina", categoria: "Calças & bermudas", cor: "Areia", descricao: "Combina com camisa, polo e camiseta. A peça curinga do kit." },
    { id: "calca-jeans-azul", nome: "Calça jeans reta", marca: "Calvin Klein", categoria: "Calças & bermudas", cor: "Jeans azul", descricao: "Jeans de verdade, sem exagero: veste bem hoje e daqui a anos." },
    { id: "bermuda-sarja", nome: "Bermuda de sarja", marca: "Richards", categoria: "Calças & bermudas", cor: "Bege", descricao: "Pra o fim de semana arrumado, com o acabamento que você já conhece." },
    { id: "blazer-preto", nome: "Blazer slim", marca: "Richards", categoria: "Alfaiataria", cor: "Preto", descricao: "Vestiu, mudou o nível do look. Pro evento, pra foto e pra vida." },
    { id: "conjunto-ogochi", nome: "Conjunto de alfaiataria", marca: "Ogochi", categoria: "Alfaiataria", cor: "Marinho", descricao: "O kit pronto pra quem quer sair resolvido: paletó e calça combinando." }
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
        '<span class="marca-nota">' + (qtd ? qtd + (qtd === 1 ? " peça de exemplo" : " peças de exemplo") : "na sua arara") + " · ver na coleção</span>" +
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
    var tamanhos = ["P", "M", "G", "GG"].map(function (t) {
      return '<button type="button" class="tamanho' + (t === "M" ? " tamanho-ativo" : "") + '" data-tamanho="' + t + '" aria-pressed="' + (t === "M") + '">' + t + "</button>";
    }).join("");
    return '<article class="produto" data-id="' + p.id + '">' +
      '<div class="produto-palco">' +
        '<span class="selo-exemplo">Exemplo ilustrativo</span>' +
        window.DHOMEM.fotoProduto(p, "produto-foto") +
      "</div>" +
      '<div class="produto-info">' +
        '<p class="produto-marca">' + p.marca + " · " + p.categoria + "</p>" +
        "<h3>" + p.nome + "</h3>" +
        '<p class="produto-cor">Cor de exemplo: ' + p.cor + "</p>" +
        '<p class="produto-desc">' + p.descricao + "</p>" +
        '<p class="produto-preco">Consultar no WhatsApp</p>' +
        '<div class="produto-tamanhos" role="group" aria-label="Tamanho de ' + p.nome + '">' + tamanhos + "</div>" +
        '<button class="btn btn-dourado produto-adicionar" type="button" data-adicionar="' + p.id + '">Adicionar ao kit</button>' +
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
      ? "Mostrando " + lista.length + (lista.length === 1 ? " peça de exemplo" : " peças de exemplo") +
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
