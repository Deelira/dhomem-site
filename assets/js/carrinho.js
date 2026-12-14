/* ============================================================
   D'HOMEM — o kit do cliente (carrinho do protótipo)

   O cliente separa as peças na arara, confere o kit montado e
   manda o pedido pronto pro WhatsApp da loja. Sem pagamento
   online: quem fecha a venda é você, na conversa.

   Nesta demonstração o kit fica salvo no navegador
   (localStorage). Em produção, o mesmo fluxo pode gravar o
   pedido num backend antes de abrir o WhatsApp — o ponto de
   troca são as funções carregarKit/salvarKit abaixo.
   ============================================================ */

(function () {
  "use strict";

  var WHATSAPP_LOJA = "5583991570851";
  var CHAVE_KIT = "dhomem-kit-v1";

  var gaveta = document.getElementById("gavetaKit");
  var veu = document.getElementById("veu");
  var lista = document.getElementById("kitLista");
  var vazio = document.getElementById("kitVazio");
  var rodape = document.getElementById("gavetaRodape");
  var contagem = document.getElementById("carrinhoContagem");
  var barraKit = document.getElementById("barraKit");
  var barraTexto = document.getElementById("barraKitTexto");
  var enviarPedido = document.getElementById("enviarPedido");
  var provarKit = document.getElementById("provarKit");

  function carregarKit() {
    try {
      var bruto = localStorage.getItem(CHAVE_KIT);
      var itens = bruto ? JSON.parse(bruto) : [];
      return Array.isArray(itens) ? itens.filter(function (i) {
        return i && window.DHOMEM.produtoPorId(i.id);
      }) : [];
    } catch (e) { return []; }
  }

  function salvarKit() {
    try { localStorage.setItem(CHAVE_KIT, JSON.stringify(kit)); } catch (e) { /* aparelho sem espaço: o kit segue na tela */ }
  }

  var kit = carregarKit();

  function totalPecas() {
    return kit.reduce(function (soma, i) { return soma + i.quantidade; }, 0);
  }

  /* Mensagem que cai pronta na conversa da loja. */
  function mensagemPedido() {
    var linhas = ["Olá! Vim pela página da D'HOMEM e montei esse kit:"];
    kit.forEach(function (item) {
      var p = window.DHOMEM.produtoPorId(item.id);
      linhas.push("• " + p.nome + " (" + p.marca + ") — tamanho " + item.tamanho +
        (item.quantidade > 1 ? " × " + item.quantidade : ""));
    });
    linhas.push("Pode me passar preço e disponibilidade?");
    return linhas.join("\n");
  }

  function linkWhatsApp() {
    return "https://wa.me/" + WHATSAPP_LOJA + "?text=" + encodeURIComponent(mensagemPedido());
  }

  function desenhar() {
    var total = totalPecas();
    contagem.hidden = total === 0;
    contagem.textContent = total;
    barraKit.hidden = total === 0;
    barraTexto.textContent = total === 1 ? "1 peça no seu kit" : total + " peças no seu kit";
    vazio.hidden = kit.length > 0;
    rodape.hidden = kit.length === 0;

    lista.innerHTML = kit.map(function (item, indice) {
      var p = window.DHOMEM.produtoPorId(item.id);
      return '<li class="kit-item">' +
        '<div class="kit-item-peca">' + window.DHOMEM.pecaSVG(p.tipo, p.principal, p.detalhe) + "</div>" +
        '<div class="kit-item-info">' +
          '<p class="produto-marca">' + p.marca + "</p>" +
          "<h3>" + p.nome + "</h3>" +
          "<p>Tamanho " + item.tamanho + " · " + p.cor + "</p>" +
          '<div class="kit-quantidade" role="group" aria-label="Quantidade de ' + p.nome + '">' +
            '<button type="button" data-diminuir="' + indice + '" aria-label="Diminuir quantidade">−</button>' +
            "<span>" + item.quantidade + "</span>" +
            '<button type="button" data-aumentar="' + indice + '" aria-label="Aumentar quantidade">+</button>' +
          "</div>" +
        "</div>" +
        '<button class="kit-remover" type="button" data-remover="' + indice + '">Remover</button>' +
      "</li>";
    }).join("");

    enviarPedido.href = kit.length ? linkWhatsApp() : "https://wa.me/" + WHATSAPP_LOJA;

    lista.querySelectorAll("[data-remover]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = kit.splice(Number(btn.getAttribute("data-remover")), 1)[0];
        var p = item && window.DHOMEM.produtoPorId(item.id);
        salvarKit(); desenhar();
        if (p) window.DHOMEM.toast(p.nome + " saiu do kit.");
      });
    });
    lista.querySelectorAll("[data-aumentar]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        kit[Number(btn.getAttribute("data-aumentar"))].quantidade += 1;
        salvarKit(); desenhar();
      });
    });
    lista.querySelectorAll("[data-diminuir]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = kit[Number(btn.getAttribute("data-diminuir"))];
        item.quantidade -= 1;
        if (item.quantidade < 1) kit.splice(kit.indexOf(item), 1);
        salvarKit(); desenhar();
      });
    });

    if (window.DHOMEM.desenharEspelho) window.DHOMEM.desenharEspelho(kit);
    document.dispatchEvent(new CustomEvent("dhomem:kit", { detail: { kit: kit.slice() } }));
  }

  /* ---------- abrir e fechar a gaveta ---------- */
  var ultimoFoco = null;
  function abrir() {
    ultimoFoco = document.activeElement;
    veu.hidden = false;
    gaveta.hidden = false;
    requestAnimationFrame(function () {
      veu.classList.add("veu-visivel");
      gaveta.classList.add("gaveta-aberta");
    });
    document.body.classList.add("sem-rolagem");
    document.getElementById("fecharCarrinho").focus();
  }
  function fechar() {
    veu.classList.remove("veu-visivel");
    gaveta.classList.remove("gaveta-aberta");
    document.body.classList.remove("sem-rolagem");
    setTimeout(function () { veu.hidden = true; gaveta.hidden = true; }, 260);
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }

  document.getElementById("abrirCarrinho").addEventListener("click", abrir);
  document.getElementById("barraKitAbrir").addEventListener("click", abrir);
  document.getElementById("fecharCarrinho").addEventListener("click", fechar);
  document.getElementById("continuarPasseando").addEventListener("click", fechar);
  veu.addEventListener("click", fechar);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !gaveta.hidden) fechar();
  });

  provarKit.addEventListener("click", function () {
    fechar();
    if (window.DHOMEM.abrirProvador) window.DHOMEM.abrirProvador();
  });

  /* ---------- API usada pela coleção e pelo provador ---------- */
  window.DHOMEM.adicionarAoKit = function (produto, tamanho, opcoes) {
    opcoes = opcoes || {};
    var existente = kit.filter(function (i) {
      return i.id === produto.id && i.tamanho === tamanho;
    })[0];
    if (existente) existente.quantidade += 1;
    else kit.push({ id: produto.id, tamanho: tamanho, quantidade: 1 });
    salvarKit(); desenhar();
    if (!opcoes.silencioso) {
      window.DHOMEM.toast(produto.nome + " (tam. " + tamanho + ") entrou no seu kit.");
    }
    if (opcoes.abrir !== false) abrir();
  };
  window.DHOMEM.kitAtual = function () { return kit.slice(); };
  window.DHOMEM.linkPedidoWhatsApp = linkWhatsApp;
  window.DHOMEM.abrirKit = abrir;
  window.DHOMEM.fecharKit = fechar;

  desenhar();
})();
