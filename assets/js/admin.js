/* ============================================================
   D'HOMEM — área da loja (admin da vitrine viva)

   Padrão do Alisson (13/12/2026): admin separado do visitante.
   Esta página (admin.html) é só da loja: endereço direto, sem
   link na página pública e com meta noindex. A página pública
   (index.html + vitrine.js) é só leitura pro cliente — login,
   postar e excluir moram apenas aqui.

   Como funciona nesta demonstração:
   - Login de demonstração (credenciais entregues pessoalmente
     pelo Alisson; não ficam escritas na tela nem no README).
   - Postagens ficam salvas no navegador (localStorage) deste
     aparelho, nas MESMAS chaves que a página pública lê — o que
     a loja posta aqui aparece lá na hora (neste aparelho).
   - A foto escolhida é reduzida no próprio navegador antes de
     salvar, pra não estourar o espaço do localStorage.

   Para virar produção (ver README):
   - Login real no servidor, só da loja.
   - Trocar o localStorage por API + banco de dados (o ponto de
     troca são carregarPosts/salvarPosts).
   - Foto enviada pra um armazenamento de imagens no servidor.
   ============================================================ */

(function () {
  "use strict";

  var LOGIN_DEMO = { usuario: "dhomem", senhaCodificada: "ZGVtbzEyMw==" };
  var CHAVE_POSTS = "dhomem-vitrine-posts-v1";
  var CHAVE_SESSAO = "dhomem-vitrine-logado";
  var CHAVE_INTERACOES = "dhomem-vitrine-interacoes-v1";

  /* Mesmas postagens de exemplo da página pública, pra prévia
     mostrar a vitrine do jeitinho que o cliente vê. */
  function arteExemplo(pecas) {
    return '<div class="post-fotos post-fotos-' + Math.min(pecas.length, 3) + '">' + pecas.slice(0, 3).map(function (id) {
      var p = window.DHOMEM.produtoPorId(id);
      return window.DHOMEM.fotoProduto(p, "post-foto-exemplo");
    }).join("") + "</div>";
  }

  var POSTS_EXEMPLO = [
    {
      id: "exemplo-colecao", exemplo: true, quando: "Exemplo ilustrativo",
      legenda: "Chegou novidade na arara. Passa aqui na loja pra conferir de perto — Av. Padre Rolim, 92.",
      arte: function () { return arteExemplo(["polo-marinho", "camisa-social-branca", "blazer-preto"]); }
    },
    {
      id: "exemplo-fim-de-ano", exemplo: true, quando: "Exemplo ilustrativo",
      legenda: "Seu fim de ano merece um novo estilo. Monta seu kit aqui na página e prova sem sair de casa.",
      arte: function () { return arteExemplo(["conjunto-ogochi"]); }
    },
    {
      id: "exemplo-marcas", exemplo: true, quando: "Exemplo ilustrativo",
      legenda: "Calvin Klein, Tommy Hilfiger, Oficina, Reserva e Richards: as marcas que você já conhece, num endereço só.",
      arte: function () { return arteExemplo(["camiseta-preta", "calca-jeans-azul"]); }
    },
    {
      id: "exemplo-provador", exemplo: true, quando: "Exemplo ilustrativo",
      legenda: "Novidade chegando: monte o kit, envie sua foto e veja como fica em você, direto daqui.",
      arte: function () { return arteExemplo(["camisa-linho-areia", "bermuda-sarja"]); }
    }
  ];

  var feed = document.getElementById("adminFeed");
  var caixaLogin = document.getElementById("adminLogin");
  var painel = document.getElementById("adminPainel");
  var btnSair = document.getElementById("sairAdmin");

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
  function salvarPosts(posts) { return gravarJSON(CHAVE_POSTS, posts); }
  function carregarInteracoes() { return lerJSON(CHAVE_INTERACOES, {}); }

  function logado() { return sessionStorage.getItem(CHAVE_SESSAO) === "1" || localStorage.getItem(CHAVE_SESSAO) === "1"; }

  function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function cartaoPost(post) {
    var inter = carregarInteracoes()[post.id] || { curtidas: 0, comentarios: [] };
    /* Postagem só com legenda (sem foto) ganha foto ilustrativa da coleção. */
    var midia = post.foto
      ? '<img class="post-foto" src="' + escapar(post.foto) + '" alt="Foto postada pela loja">'
      : (post.arte
          ? post.arte()
          : arteExemplo(["camisa-social-branca", "calca-chino-areia"]));
    var id = escapar(post.id);
    var resumo = [];
    if (inter.curtidas) resumo.push(inter.curtidas + (inter.curtidas === 1 ? " curtida" : " curtidas"));
    if (inter.comentarios && inter.comentarios.length) {
      resumo.push(inter.comentarios.length + (inter.comentarios.length === 1 ? " comentário" : " comentários"));
    }
    return '<article class="post" data-post="' + id + '">' +
      '<header class="post-topo">' +
        '<span class="post-avatar" aria-hidden="true">' + window.DHOMEM.fotoAmbiente("avatar", "post-avatar-foto", "") + "</span>" +
        '<div><strong>dhomemcz</strong><span>' + escapar(post.quando) + "</span></div>" +
        (post.exemplo
          ? '<span class="selo-exemplo selo-exemplo-claro">Exemplo</span>'
          : '<button class="post-excluir" type="button" data-excluir="' + id + '">Excluir</button>') +
      "</header>" +
      '<div class="post-midia">' + midia + "</div>" +
      '<p class="post-legenda"><strong>dhomemcz</strong> ' + escapar(post.legenda) + "</p>" +
      (resumo.length ? '<p class="admin-post-resumo">' + resumo.join(" · ") + "</p>" : "") +
    "</article>";
  }

  function desenharFeed() {
    var posts = carregarPosts().concat(POSTS_EXEMPLO);
    feed.innerHTML = posts.map(cartaoPost).join("");

    feed.querySelectorAll("[data-excluir]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-excluir");
        salvarPosts(carregarPosts().filter(function (p) { return p.id !== id; }));
        desenharFeed();
        if (window.atualizarDashboardEstoque) window.atualizarDashboardEstoque();
        window.DHOMEM.toast("Postagem excluída da vitrine.");
      });
    });
  }

  function desenharPainel() {
    if (window.atualizarDashboardEstoque) window.atualizarDashboardEstoque();
    document.documentElement.classList.toggle("adm-conectado", logado());
    caixaLogin.hidden = logado();
    painel.hidden = !logado();
    btnSair.hidden = !logado();
    if (logado()) desenharFeed();
  }

  /* ---------- login de demonstração ---------- */
  document.getElementById("formLogin").addEventListener("submit", function (e) {
    e.preventDefault();
    var usuario = document.getElementById("loginUsuario").value.trim().toLowerCase();
    var senha = document.getElementById("loginSenha").value;
    var erro = document.getElementById("loginErro");
    if (usuario === LOGIN_DEMO.usuario && btoa(senha) === LOGIN_DEMO.senhaCodificada) {
      erro.hidden = true;
      try { localStorage.setItem(CHAVE_SESSAO, "1"); } catch (err) { sessionStorage.setItem(CHAVE_SESSAO, "1"); }
      desenharPainel();
      window.DHOMEM.toast("Você entrou. Agora posta a foto da novidade.");
    } else {
      erro.hidden = false;
    }
  });

  btnSair.addEventListener("click", function () {
    localStorage.removeItem(CHAVE_SESSAO);
    sessionStorage.removeItem(CHAVE_SESSAO);
    desenharPainel();
  });

  /* ---------- postar novidade ---------- */
  var fotoPostDataUrl = null;
  var entradaFoto = document.getElementById("postFoto");
  var previa = document.getElementById("postPrevia");
  var erroPost = document.getElementById("postErro");

  /* Reduz a foto no navegador antes de salvar (localStorage é pequeno). */
  function reduzirFoto(arquivo, pronto) {
    var url = URL.createObjectURL(arquivo);
    var img = new Image();
    img.onload = function () {
      var max = 900;
      var escala = Math.min(1, max / Math.max(img.width, img.height));
      var canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * escala);
      canvas.height = Math.round(img.height * escala);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      pronto(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = function () { URL.revokeObjectURL(url); pronto(null); };
    img.src = url;
  }

  entradaFoto.addEventListener("change", function () {
    var arquivo = entradaFoto.files && entradaFoto.files[0];
    erroPost.hidden = true;
    if (!arquivo) return;
    if (!/^image\//.test(arquivo.type)) {
      erroPost.textContent = "Esse arquivo não é uma foto. Escolhe uma imagem da peça ou da loja.";
      erroPost.hidden = false;
      return;
    }
    reduzirFoto(arquivo, function (dataUrl) {
      if (!dataUrl) {
        erroPost.textContent = "Não consegui ler essa foto. Tenta outra imagem.";
        erroPost.hidden = false;
        return;
      }
      fotoPostDataUrl = dataUrl;
      previa.src = dataUrl;
      previa.hidden = false;
    });
  });

  document.getElementById("formPostar").addEventListener("submit", function (e) {
    e.preventDefault();
    var legenda = document.getElementById("postLegenda").value.trim();
    if (!fotoPostDataUrl && !legenda) {
      erroPost.textContent = "Insere a foto da novidade ou escreve uma legenda pra publicar.";
      erroPost.hidden = false;
      return;
    }
    var agora = new Date();
    var post = {
      id: "post-" + agora.getTime(),
      exemplo: false,
      quando: "Postado agora · " + agora.toLocaleDateString("pt-BR"),
      legenda: legenda || "Novidade na loja. Passa aqui pra conferir de perto.",
      foto: fotoPostDataUrl
    };
    if (!post.foto) {
      /* Sem foto, a postagem ganha uma foto ilustrativa da coleção. */
      post.arteId = "camisa-social-branca";
      post.foto = null;
    }
    var posts = carregarPosts();
    posts.unshift(post);
    if (!salvarPosts(posts)) {
      erroPost.textContent = "O aparelho ficou sem espaço pra salvar. Exclui uma postagem antiga e tenta de novo.";
      erroPost.hidden = false;
      return;
    }
    erroPost.hidden = true;
    fotoPostDataUrl = null;
    entradaFoto.value = "";
    previa.hidden = true;
    document.getElementById("postLegenda").value = "";
    desenharFeed();
    if (window.atualizarDashboardEstoque) window.atualizarDashboardEstoque();
    feed.scrollTop = 0;
    window.DHOMEM.toast("Novidade publicada na sua vitrine.");
  });

  desenharPainel();
})();
