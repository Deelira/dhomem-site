/* ============================================================
   D'HOMEM — coleção exposta (protótipo que montei pra você)

   As peças abaixo são EXEMPLOS ILUSTRATIVOS desenhados em SVG,
   nos tons da loja, pra você testar o passeio sem depender de
   foto externa. Na versão final, cada peça vira a foto real do
   seu estoque, com preço, tamanhos e disponibilidade — o ponto
   de troca é esta lista PRODUTOS (ou uma API do seu estoque).
   ============================================================ */

(function () {
  "use strict";

  window.DHOMEM = window.DHOMEM || {};

  var MARCAS = ["Calvin Klein", "Tommy Hilfiger", "Oficina", "Reserva", "Richards", "Ogochi"];
  var CATEGORIAS = ["Camisas", "Polos & camisetas", "Calças & bermudas", "Alfaiataria"];

  var PRODUTOS = [
    { id: "camisa-social-branca", nome: "Camisa social manga longa", marca: "Calvin Klein", categoria: "Camisas", tipo: "camisa", cor: "Branco gelo", principal: "#e9e4d8", detalhe: "#12234d", descricao: "A clássica que resolve o fim de ano: social, limpa e fácil de combinar." },
    { id: "camisa-linho-areia", nome: "Camisa de linho manga curta", marca: "Oficina", categoria: "Camisas", tipo: "camisa-curta", cor: "Areia", principal: "#cdb894", detalhe: "#7a5c2e", descricao: "Leve pro calor de Cajazeiras, com caimento arrumado sem esforço." },
    { id: "polo-marinho", nome: "Polo piquet premium", marca: "Tommy Hilfiger", categoria: "Polos & camisetas", tipo: "polo", cor: "Azul-marinho", principal: "#16294f", detalhe: "#c9a45c", descricao: "A polo que vai do trabalho pro jantar sem trocar de roupa." },
    { id: "camiseta-preta", nome: "Camiseta premium gola careca", marca: "Reserva", categoria: "Polos & camisetas", tipo: "camiseta", cor: "Preto", principal: "#17171a", detalhe: "#c9a45c", descricao: "Básica do jeito certo: tecido encorpado e gola que não deforma." },
    { id: "calca-chino-areia", nome: "Calça chino slim", marca: "Oficina", categoria: "Calças & bermudas", tipo: "calca", cor: "Areia", principal: "#b49b72", detalhe: "#5c4a2c", descricao: "Combina com camisa, polo e camiseta. A peça curinga do kit." },
    { id: "calca-jeans-azul", nome: "Calça jeans reta", marca: "Calvin Klein", categoria: "Calças & bermudas", tipo: "calca", cor: "Jeans azul", principal: "#274b8f", detalhe: "#d8b978", descricao: "Jeans de verdade, sem exagero: veste bem hoje e daqui a anos." },
    { id: "bermuda-sarja", nome: "Bermuda de sarja", marca: "Richards", categoria: "Calças & bermudas", tipo: "bermuda", cor: "Bege", principal: "#c9b48c", detalhe: "#6e5836", descricao: "Pra o fim de semana arrumado, com o acabamento que você já conhece." },
    { id: "blazer-preto", nome: "Blazer slim", marca: "Richards", categoria: "Alfaiataria", tipo: "blazer", cor: "Preto", principal: "#131316", detalhe: "#e9e4d8", descricao: "Vestiu, mudou o nível do look. Pro evento, pra foto e pra vida." },
    { id: "conjunto-ogochi", nome: "Conjunto camisa + calça", marca: "Ogochi", categoria: "Alfaiataria", tipo: "conjunto", cor: "Marinho e areia", principal: "#1d3468", detalhe: "#b49b72", descricao: "O kit pronto pra quem quer sair resolvido: camisa e calça combinando." }
  ];

  /* ---------- desenhos das peças (SVG próprio, sem foto externa) ---------- */
  function botoes(x, ys, cor) {
    return ys.map(function (y) { return '<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="' + cor + '"/>'; }).join("");
  }

  function pecaSVG(tipo, principal, detalhe) {
    var traco = 'stroke="rgba(10,18,38,.35)" stroke-width="2" stroke-linejoin="round"';
    var corpo = "";
    if (tipo === "camisa" || tipo === "camisa-curta") {
      var manga = tipo === "camisa"
        ? "M70 40 L52 50 L36 152 L58 158 L63 98 L63 198 Q100 206 137 198 L137 98 L142 158 L164 152 L148 50 L130 40 Q100 56 70 40 Z"
        : "M70 40 L48 54 L34 104 L60 114 L63 96 L63 198 Q100 206 137 198 L137 96 L140 114 L166 104 L152 54 L130 40 Q100 56 70 40 Z";
      corpo =
        '<path d="' + manga + '" fill="' + principal + '" ' + traco + "/>" +
        '<path d="M82 44 L100 66 L118 44 L108 38 Q100 44 92 38 Z" fill="' + detalhe + '"/>' +
        '<line x1="100" y1="66" x2="100" y2="198" stroke="' + detalhe + '" stroke-width="2" opacity=".55"/>' +
        botoes(100, [82, 104, 126, 148, 170], detalhe) +
        '<rect x="70" y="96" width="18" height="20" rx="2" fill="none" stroke="' + detalhe + '" stroke-width="1.6" opacity=".6"/>';
    } else if (tipo === "polo") {
      corpo =
        '<path d="M72 42 L48 56 L34 108 L60 118 L63 98 L63 198 Q100 206 137 198 L137 98 L140 118 L166 108 L152 56 L128 42 Q100 56 72 42 Z" fill="' + principal + '" ' + traco + "/>" +
        '<path d="M80 40 L100 70 L120 40 L132 48 L100 84 L68 48 Z" fill="' + detalhe + '"/>' +
        '<path d="M100 84 L100 112" stroke="' + detalhe + '" stroke-width="3"/>' +
        botoes(100, [92, 104], "#f3ead8") +
        '<path d="M63 186 Q100 194 137 186" fill="none" stroke="' + detalhe + '" stroke-width="3" opacity=".8"/>';
    } else if (tipo === "camiseta") {
      corpo =
        '<path d="M74 42 L46 58 L32 110 L60 120 L63 98 L63 198 Q100 206 137 198 L137 98 L140 120 L168 110 L154 58 L126 42 Q100 62 74 42 Z" fill="' + principal + '" ' + traco + "/>" +
        '<path d="M78 44 Q100 62 122 44 Q100 74 78 44 Z" fill="none" stroke="' + detalhe + '" stroke-width="3"/>' +
        '<circle cx="118" cy="104" r="5" fill="none" stroke="' + detalhe + '" stroke-width="2"/>';
    } else if (tipo === "calca" || tipo === "bermuda") {
      var barra = tipo === "calca" ? 202 : 138;
      corpo =
        '<path d="M62 34 L138 34 L146 ' + barra + ' L117 ' + barra + ' L100 96 L83 ' + barra + ' L54 ' + barra + ' Z" fill="' + principal + '" ' + traco + "/>" +
        '<rect x="62" y="34" width="76" height="16" fill="' + detalhe + '" opacity=".85"/>' +
        '<circle cx="100" cy="42" r="3" fill="#14213d"/>' +
        '<path d="M66 54 Q80 66 78 84 M134 54 Q120 66 122 84" fill="none" stroke="' + detalhe + '" stroke-width="2" opacity=".7"/>' +
        '<line x1="100" y1="50" x2="100" y2="92" stroke="' + detalhe + '" stroke-width="2" opacity=".55"/>';
    } else if (tipo === "blazer") {
      corpo =
        '<path d="M70 40 L52 50 L38 156 L60 162 L63 100 L63 200 Q100 208 137 200 L137 100 L140 162 L162 156 L148 50 L130 40 Q100 54 70 40 Z" fill="' + principal + '" ' + traco + "/>" +
        '<path d="M84 44 L100 118 L116 44 Q100 54 84 44 Z" fill="' + detalhe + '"/>' +
        '<path d="M84 44 L100 118 L78 96 L72 52 Z M116 44 L100 118 L122 96 L128 52 Z" fill="#23232a"/>' +
        botoes(100, [132, 150], "#c9a45c") +
        '<rect x="72" y="150" width="16" height="5" fill="#b08d4f" opacity=".8"/><rect x="112" y="150" width="16" height="5" fill="#b08d4f" opacity=".8"/>';
    } else if (tipo === "conjunto") {
      corpo =
        '<g transform="translate(18,-6) scale(.82)">' + pecaSVG("camisa", principal, "#c9a45c").replace(/<\/?svg[^>]*>/g, "") + "</g>" +
        '<g transform="translate(38,104) scale(.62)">' + pecaSVG("calca", detalhe, "#5c4a2c").replace(/<\/?svg[^>]*>/g, "") + "</g>";
    }
    return '<svg viewBox="0 0 200 230" role="img" aria-hidden="true" focusable="false">' + corpo + "</svg>";
  }

  window.DHOMEM.produtos = PRODUTOS;
  window.DHOMEM.marcas = MARCAS;
  window.DHOMEM.pecaSVG = pecaSVG;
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

  /* ---------- artes dos ambientes do passeio ---------- */
  var ARTES = {
    vitrine: '<svg viewBox="0 0 300 190"><path d="M70 180V80a80 80 0 0 1 160 0v100" fill="none" stroke="#b08d4f" stroke-width="3"/><line x1="92" y1="104" x2="208" y2="104" stroke="#b08d4f" stroke-width="3"/><path d="M112 104l12-8 12 8 6 44-12 3v26h-12v-26l-12-3Z" fill="#22365e"/><path d="M162 104l12-8 12 8 6 44-12 3v26h-12v-26l-12-3Z" fill="#efe6d2"/><line x1="30" y1="180" x2="270" y2="180" stroke="#b08d4f" stroke-width="2" opacity=".6"/></svg>',
    araras: '<svg viewBox="0 0 300 190"><line x1="34" y1="52" x2="266" y2="52" stroke="#b08d4f" stroke-width="4" stroke-linecap="round"/><line x1="44" y1="52" x2="44" y2="178" stroke="#b08d4f" stroke-width="3"/><line x1="256" y1="52" x2="256" y2="178" stroke="#b08d4f" stroke-width="3"/>' +
      [62, 108, 154, 200].map(function (x, i) {
        var cores = ["#22365e", "#e9e0ca", "#23232a", "#6e2a33"];
        return '<path d="M' + x + ' 52l14-9 14 9 7 52-13 4v58h-16v-58l-13-4Z" fill="' + cores[i] + '"/>';
      }).join("") + "</svg>",
    provador: '<svg viewBox="0 0 300 190"><path d="M105 182V74a45 45 0 0 1 90 0v108" fill="#fbf8f1" stroke="#b08d4f" stroke-width="3"/><circle cx="150" cy="76" r="13" fill="#b08d4f"/><path d="M150 92c-24 0-36 12-39 32l-5 46 16 4 4-36v44h48v-44l4 36 16-4-5-46c-3-20-15-32-39-32Z" fill="#22365e"/><path d="M60 60l6 14 14 6-14 6-6 14-6-14-14-6 14-6Z M238 40l5 11 11 5-11 5-5 11-5-11-11-5 11-5Z" fill="#b08d4f"/></svg>',
    balcao: '<svg viewBox="0 0 300 190"><rect x="46" y="118" width="208" height="14" rx="3" fill="#b08d4f"/><rect x="62" y="132" width="176" height="48" fill="#e9e0ca" stroke="#b08d4f" stroke-opacity=".5"/><path d="M126 118l8-34h32l8 34Z" fill="#efe6d2"/><path d="M138 84a12 12 0 0 1 24 0" fill="none" stroke="#b08d4f" stroke-width="4"/><text x="150" y="162" text-anchor="middle" fill="#14213d" font-family="Georgia,serif" font-size="17">D\'HOMEM</text></svg>'
  };
  document.querySelectorAll("[data-arte]").forEach(function (el) {
    el.innerHTML = ARTES[el.getAttribute("data-arte")] || "";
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
        '<span class="produto-cabide" aria-hidden="true"></span>' +
        '<div class="produto-peca">' + pecaSVG(p.tipo, p.principal, p.detalhe) + "</div>" +
        '<span class="produto-sombra" aria-hidden="true"></span>' +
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
      return '<div class="espelho-peca">' + pecaSVG(p.tipo, p.principal, p.detalhe) + "</div>";
    }).join("");
  };

  desenharFiltros();
  desenharColecao();
  window.DHOMEM.desenharEspelho(null);
})();
