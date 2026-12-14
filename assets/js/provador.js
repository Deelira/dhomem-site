/* ============================================================
   D'HOMEM — provador virtual (DEMONSTRAÇÃO honesta)

   Como funciona nesta demonstração:
   - O cliente monta o kit, envia uma foto de corpo inteiro e
     vê uma COMPOSIÇÃO ESTILIZADA da foto dele com as peças do
     kit ao redor, com o selo "Demonstração do provador".
   - Nenhuma IA real edita a foto aqui, e a interface diz isso
     com todas as letras. A foto fica só na memória do aparelho:
     não é enviada pra servidor nenhum e não é salva.

   ============================================================
   PONTO DE TROCA PARA A VERSÃO REAL (pacote maior)
   ============================================================
   A função gerarResultadoComIA() abaixo é o único lugar que
   muda. Na versão completa ela chama um backend nosso, por
   exemplo:

     const dados = new FormData();
     dados.append("foto", arquivoDaFoto);
     dados.append("kit", JSON.stringify(itensDoKit));
     const resposta = await fetch("/api/provador", {
       method: "POST", body: dados
     });
     const { imagemUrl } = await resposta.json();

   O backend (nunca o navegador, pra chave não vazar) chama a
   API de edição de imagem escolhida, devolve a foto do cliente
   vestindo as peças e apaga a foto original em seguida.
   Antes de vender isso, fechar com o dono da loja:
   - custo por prova gerada e limite de provas por cliente;
   - consentimento e privacidade da foto (LGPD): aviso claro,
     uso só pra gerar a prova e exclusão depois do resultado;
   - qualidade das fotos das peças (fundo limpo ajuda a IA).
   ============================================================ */

(function () {
  "use strict";

  var modal = document.getElementById("modalProvador");
  var etapaFoto = document.getElementById("etapaFoto");
  var etapaProcessando = document.getElementById("etapaProcessando");
  var etapaResultado = document.getElementById("etapaResultado");
  var resumo = document.getElementById("provadorKitResumo");
  var entradaFoto = document.getElementById("provadorFoto");
  var previa = document.getElementById("provadorPrevia");
  var erro = document.getElementById("provadorErro");
  var gerar = document.getElementById("gerarProvador");

  var fotoDataUrl = null; // só na memória, nunca salvo nem enviado
  var temporizadores = [];

  function kit() { return window.DHOMEM.kitAtual ? window.DHOMEM.kitAtual() : []; }

  function mostrarEtapa(etapa) {
    [etapaFoto, etapaProcessando, etapaResultado].forEach(function (e) {
      e.hidden = e !== etapa;
    });
    modal.querySelector(".modal-caixa").scrollTop = 0;
  }

  function desenharResumo() {
    var itens = kit();
    if (!itens.length) {
      resumo.innerHTML =
        "<p>Seu kit ainda está vazio. Monte o kit na coleção — ou testa agora com um kit de exemplo:</p>" +
        '<button class="btn btn-vidro-claro" type="button" id="kitExemploProvador">Usar kit de exemplo: camisa + calça</button>';
      document.getElementById("kitExemploProvador").addEventListener("click", function () {
        var camisa = window.DHOMEM.produtoPorId("camisa-social-branca");
        var calca = window.DHOMEM.produtoPorId("calca-chino-areia");
        window.DHOMEM.adicionarAoKit(camisa, "M", { abrir: false, silencioso: true });
        window.DHOMEM.adicionarAoKit(calca, "M", { abrir: false, silencioso: true });
        desenharResumo();
        window.DHOMEM.toast("Kit de exemplo montado: camisa + calça.");
      });
      return;
    }
    resumo.innerHTML = "<p><strong>Seu kit:</strong></p><ul>" + itens.map(function (item) {
      var p = window.DHOMEM.produtoPorId(item.id);
      return "<li>" + p.nome + " (" + p.marca + ") — tam. " + item.tamanho +
        (item.quantidade > 1 ? " × " + item.quantidade : "") + "</li>";
    }).join("") + "</ul>";
  }

  function abrir() {
    desenharResumo();
    mostrarEtapa(etapaFoto);
    modal.hidden = false;
    document.body.classList.add("sem-rolagem");
    requestAnimationFrame(function () { modal.classList.add("modal-aberto"); });
    document.getElementById("fecharProvador").focus();
  }

  function fechar() {
    modal.classList.remove("modal-aberto");
    document.body.classList.remove("sem-rolagem");
    temporizadores.forEach(clearTimeout);
    temporizadores = [];
    setTimeout(function () { modal.hidden = true; }, 220);
  }

  document.getElementById("abrirProvadorSecao").addEventListener("click", abrir);
  document.getElementById("fecharProvador").addEventListener("click", fechar);
  document.getElementById("fecharResultado").addEventListener("click", fechar);
  modal.addEventListener("click", function (e) { if (e.target === modal) fechar(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) fechar();
  });

  /* ---------- foto do cliente ---------- */
  entradaFoto.addEventListener("change", function () {
    var arquivo = entradaFoto.files && entradaFoto.files[0];
    erro.hidden = true;
    if (!arquivo) return;
    if (!/^image\//.test(arquivo.type)) {
      erro.textContent = "Esse arquivo não é uma foto. Escolhe uma imagem de corpo inteiro.";
      erro.hidden = false;
      return;
    }
    if (arquivo.size > 12 * 1024 * 1024) {
      erro.textContent = "A foto é muito pesada (mais de 12 MB). Tenta uma foto menor.";
      erro.hidden = false;
      return;
    }
    var leitor = new FileReader();
    leitor.onload = function () {
      fotoDataUrl = leitor.result;
      previa.src = fotoDataUrl;
      previa.hidden = false;
      gerar.disabled = false;
      gerar.textContent = "Provar agora";
    };
    leitor.onerror = function () {
      erro.textContent = "Não consegui ler essa foto. Tenta outra imagem.";
      erro.hidden = false;
    };
    leitor.readAsDataURL(arquivo);
  });

  /* ==========================================================
     SIMULAÇÃO — trocar esta função pela chamada ao backend
     descrita no topo do arquivo quando o pacote maior fechar.
     Ela só espera um tempinho pra tela de processamento contar
     a história; o "resultado" é montado no navegador.
     ========================================================== */
  function gerarResultadoComIA(/* fotoDataUrl, itensDoKit */) {
    return new Promise(function (resolve) {
      temporizadores.push(setTimeout(function () {
        resolve({ simulado: true });
      }, 2600));
    });
  }

  gerar.addEventListener("click", function () {
    if (!fotoDataUrl) return;
    if (!kit().length) {
      erro.textContent = "Monte seu kit primeiro — ou usa o kit de exemplo aqui em cima.";
      erro.hidden = false;
      return;
    }
    erro.hidden = true;
    document.getElementById("processandoFoto").src = fotoDataUrl;
    mostrarEtapa(etapaProcessando);

    var textos = [
      "Lendo a sua foto…",
      "Separando as peças do seu kit…",
      "Ajustando o caimento no espelho…",
      "Quase pronto…"
    ];
    var textoEl = document.getElementById("processandoTexto");
    var barra = document.getElementById("processandoProgresso");
    textos.forEach(function (texto, i) {
      temporizadores.push(setTimeout(function () {
        textoEl.textContent = texto;
        barra.style.width = ((i + 1) / textos.length * 100) + "%";
      }, i * 650));
    });
    barra.style.width = "8%";

    gerarResultadoComIA(fotoDataUrl, kit()).then(function () {
      mostrarResultado();
    });
  });

  function mostrarResultado() {
    var itens = kit();
    document.getElementById("resultadoFoto").src = fotoDataUrl;
    document.getElementById("resultadoPecas").innerHTML = itens.slice(0, 4).map(function (item, i) {
      var p = window.DHOMEM.produtoPorId(item.id);
      return '<figure class="resultado-peca resultado-peca-' + (i % 2 === 0 ? "esq" : "dir") + '" style="--ordem:' + i + '">' +
        window.DHOMEM.pecaSVG(p.tipo, p.principal, p.detalhe) +
        "<figcaption>" + p.nome + "<span>tam. " + item.tamanho + "</span></figcaption></figure>";
    }).join("");
    document.getElementById("resultadoLegenda").textContent =
      "Kit provado: " + itens.map(function (item) {
        var p = window.DHOMEM.produtoPorId(item.id);
        return p.nome + " (" + p.marca + ", tam. " + item.tamanho + ")";
      }).join(" + ") + ".";
    document.getElementById("resultadoWhats").href = window.DHOMEM.linkPedidoWhatsApp();
    mostrarEtapa(etapaResultado);
  }

  document.getElementById("trocarFoto").addEventListener("click", function () {
    mostrarEtapa(etapaFoto);
    desenharResumo();
  });

  window.DHOMEM.abrirProvador = abrir;
})();
