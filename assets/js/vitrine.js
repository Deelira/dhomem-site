/* ============================================================
   D'HOMEM — vitrine viva, lado do cliente (só leitura)

   Padrão do Alisson (13/12/2026): admin separado do visitante.
   Esta página pública NÃO tem login, painel de postar nem botão
   de excluir — o cliente só vê as novidades, curte e comenta.
   Quem posta e exclui é a loja, na área separada dela (endereço
   direto, sem link aqui). Mesmo com a sessão da loja ativa neste
   aparelho, nada de admin aparece nesta página: o código nem
   existe aqui.

   Como funciona nesta demonstração:
   - As postagens da loja e as curtidas/comentários ficam salvos
     no navegador (localStorage) deste aparelho.
   - As chaves são as mesmas que a área da loja usa, então o que
     a loja posta lá aparece aqui na hora (neste aparelho).

   Para virar produção (ver README):
   - Trocar o localStorage por API + banco de dados (o ponto de
     troca são carregarPosts e as interações).
   ============================================================ */

(function () {
  "use strict";

  var CHAVE_POSTS = "dhomem-vitrine-posts-v1";
  var CHAVE_INTERACOES = "dhomem-vitrine-interacoes-v1";

  /* Postagens de exemplo pra você ver como fica. As artes são
     desenhos nos tons da loja; na versão final, entram as fotos
     reais que a loja postar. */
  function arteExemplo(pecas, fundo) {
    return '<div class="post-arte" style="background:' + fundo + '">' + pecas.map(function (id) {
      var p = window.DHOMEM.produtoPorId(id);
      return '<div class="post-arte-peca">' + window.DHOMEM.pecaSVG(p.tipo, p.principal, p.detalhe) + "</div>";
    }).join("") + "</div>";
  }

  var POSTS_EXEMPLO = [
    {
      id: "exemplo-colecao", exemplo: true, quando: "Exemplo ilustrativo",
      legenda: "Chegou novidade na arara. Passa aqui na loja pra conferir de perto — Av. Padre Rolim, 92.",
      arte: function () { return arteExemplo(["polo-marinho", "camisa-social-branca", "blazer-preto"], "linear-gradient(180deg, #f7f2e7, #ece1cb)"); }
    },
    {
      id: "exemplo-fim-de-ano", exemplo: true, quando: "Exemplo ilustrativo",
      legenda: "Seu fim de ano merece um novo estilo. Monta seu kit aqui na página e prova sem sair de casa.",
      arte: function () { return arteExemplo(["conjunto-ogochi"], "linear-gradient(180deg, #f4ecdc, #e6d9bd)"); }
    },
    {
      id: "exemplo-marcas", exemplo: true, quando: "Exemplo ilustrativo",
      legenda: "Calvin Klein, Tommy Hilfiger, Oficina, Reserva e Richards: as marcas que você já conhece, num endereço só.",
      arte: function () { return arteExemplo(["camiseta-preta", "calca-jeans-azul"], "linear-gradient(180deg, #f1ead9, #e2d5b8)"); }
    },
    {
      id: "exemplo-provador", exemplo: true, quando: "Exemplo ilustrativo",
      legenda: "Novidade chegando: monte o kit, envie sua foto e veja como fica em você, direto daqui.",
      arte: function () { return arteExemplo(["camisa-linho-areia", "bermuda-sarja"], "linear-gradient(180deg, #f8f3e8, #eadfc6)"); }
    }
  ];

  var feed = document.getElementById("vitrineFeed");
  if (!feed) return;

  function lerJSON(chave, padrao) {
    try {
      var v = JSON.parse(localStorage.getItem(chave));
      return v == null ? padrao : v;
    } catch (e) { return padrao; }
  }
  function gravarJSON(chave, valor) {
    try { localStorage.setItem(chave, JSON.stringify(valor)); return true; }
    catch (e) { return false; }
  }

  /* Ponto de troca pra produção: API no lugar do localStorage. */
  function carregarPosts() { return lerJSON(CHAVE_POSTS, []); }
  function carregarInteracoes() { return lerJSON(CHAVE_INTERACOES, {}); }
  function salvarInteracoes(i) { gravarJSON(CHAVE_INTERACOES, i); }

  function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function interacaoDe(id) {
    var todas = carregarInteracoes();
    if (!todas[id]) todas[id] = { curtidas: 0, curtiu: false, comentarios: [] };
    return { todas: todas, atual: todas[id] };
  }

  function cartaoPost(post) {
    var inter = interacaoDe(post.id).atual;
    /* Postagem só com legenda (sem foto) ganha uma arte da loja. */
    var midia = post.foto
      ? '<img class="post-foto" src="' + escapar(post.foto) + '" alt="Foto postada pela loja">'
      : (post.arte
          ? post.arte()
          : arteExemplo(["camisa-social-branca", "calca-chino-areia"], "linear-gradient(180deg, #f7f2e7, #ece1cb)"));
    var comentarios = inter.comentarios.map(function (c) {
      return '<li><strong>visitante</strong> ' + escapar(c) + "</li>";
    }).join("");
    var id = escapar(post.id);
    return '<article class="post" data-post="' + id + '">' +
      '<header class="post-topo">' +
        '<span class="post-avatar" aria-hidden="true">D</span>' +
        '<div><strong>dhomemcz</strong><span>' + escapar(post.quando) + "</span></div>" +
        (post.exemplo ? '<span class="selo-exemplo selo-exemplo-claro">Exemplo</span>' : "") +
      "</header>" +
      '<div class="post-midia">' + midia + "</div>" +
      '<div class="post-acoes">' +
        '<button type="button" class="post-curtir' + (inter.curtiu ? " curtiu" : "") + '" data-curtir="' + id + '" aria-pressed="' + inter.curtiu + '">' +
          (inter.curtiu ? "♥ Curtido" : "♡ Curtir") + (inter.curtidas ? " · " + inter.curtidas : "") + "</button>" +
        '<button type="button" class="post-comentar-btn" data-comentarios="' + id + '">Comentar' +
          (inter.comentarios.length ? " · " + inter.comentarios.length : "") + "</button>" +
      "</div>" +
      '<p class="post-legenda"><strong>dhomemcz</strong> ' + escapar(post.legenda) + "</p>" +
      '<div class="post-comentarios" id="comentarios-' + id + '" hidden>' +
        (comentarios ? "<ul>" + comentarios + "</ul>" : '<p class="sem-comentarios">Nenhum comentário ainda. Seja o primeiro.</p>') +
        '<form class="form-comentario" data-form-comentario="' + id + '">' +
          '<input type="text" maxlength="200" placeholder="Escreva um comentário…" aria-label="Seu comentário">' +
          '<button type="submit">Enviar</button>' +
        "</form>" +
      "</div>" +
    "</article>";
  }

  function desenharFeed() {
    var posts = carregarPosts().concat(POSTS_EXEMPLO);
    feed.innerHTML = posts.map(cartaoPost).join("");

    feed.querySelectorAll("[data-curtir]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-curtir");
        var r = interacaoDe(id);
        r.atual.curtiu = !r.atual.curtiu;
        r.atual.curtidas = Math.max(0, r.atual.curtidas + (r.atual.curtiu ? 1 : -1));
        salvarInteracoes(r.todas);
        desenharFeed();
      });
    });
    feed.querySelectorAll("[data-comentarios]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var caixa = document.getElementById("comentarios-" + btn.getAttribute("data-comentarios"));
        caixa.hidden = !caixa.hidden;
        if (!caixa.hidden) caixa.querySelector("input").focus();
      });
    });
    feed.querySelectorAll("[data-form-comentario]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = form.querySelector("input");
        var texto = input.value.trim();
        if (!texto) return;
        var r = interacaoDe(form.getAttribute("data-form-comentario"));
        r.atual.comentarios.push(texto);
        salvarInteracoes(r.todas);
        desenharFeed();
        var caixa = document.getElementById("comentarios-" + form.getAttribute("data-form-comentario"));
        if (caixa) caixa.hidden = false;
      });
    });
  }

  desenharFeed();
})();
