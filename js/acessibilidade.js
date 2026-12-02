/* ==================================================
   DESIRÉE CARDOSO — ACESSIBILIDADE
================================================== */

(() => {

    "use strict";

    /* ==================================================
       01. ELEMENTOS
    ================================================== */

    const container = document.querySelector(
        ".acessibilidade-container"
    );

    const botaoAbrir = document.getElementById(
        "btn-acessibilidade"
    );

    const painel = document.getElementById(
        "menu-acessibilidade"
    );

    const botaoFechar = document.getElementById(
        "fechar-acessibilidade"
    );

    const botaoAumentar = document.getElementById(
        "aumentar-fonte"
    );

    const botaoDiminuir = document.getElementById(
        "diminuir-fonte"
    );

    const porcentagem = document.getElementById(
        "porcentagem-fonte"
    );

    const botaoLeitura = document.getElementById(
        "leitura-voz"
    );

    const botaoRestaurar = document.getElementById(
        "restaurar-acessibilidade"
    );

    const mensagem = document.getElementById(
        "Acessibilidade-Mensagem"
    );

    if (!container || !painel || !botaoAbrir) return;

    /* ==================================================
       02. CONFIGURAÇÕES E PREFERÊNCIAS
    ================================================== */

const configuracoesPadrao = {
    tamanhoFonte: 100,
    altoContraste: false,
    fonteLegivel: false,
    espacamentoTexto: false,
    semAnimacoes: false,
    modoSimplificado: false,
    destacarInteracoes: false,
    cursorAmpliado: false
};

    let configuracoes = {
        ...configuracoesPadrao
    };

    const chaveStorage = "desiree-acessibilidade";

    function salvarConfiguracoes() {

        try {

            localStorage.setItem(
                chaveStorage,
                JSON.stringify(configuracoes)
            );

        } catch (erro) {

            console.warn(
                "Não foi possível salvar as preferências.",
                erro
            );

        }

    }

    function recuperarConfiguracoes() {

        try {

            const salvas = JSON.parse(
                localStorage.getItem(chaveStorage)
            );

            if (salvas && typeof salvas === "object") {

                Object.keys(configuracoesPadrao)
                    .forEach(chave => {

                        if (
                            typeof salvas[chave] ===
                            typeof configuracoesPadrao[chave]
                        ) {

                            configuracoes[chave] =
                                salvas[chave];

                        }

                    });

            } else {

                // Recupera as preferências do menu antigo

                const nivelAntigo = Number(
                    localStorage.getItem("nivelFonte")
                );

                if (Number.isFinite(nivelAntigo)) {

                    configuracoes.tamanhoFonte =
                        100 + nivelAntigo * 10;

                }

                configuracoes.altoContraste =
                    localStorage.getItem(
                        "altoContraste"
                    ) === "true";

            }

        } catch (erro) {

            console.warn(
                "Não foi possível recuperar as preferências.",
                erro
            );

        }

        configuracoes.tamanhoFonte = Math.max(
            80,
            Math.min(
                200,
                configuracoes.tamanhoFonte
            )
        );

    }

    /* ==================================================
       03. ABRIR E FECHAR PAINEL
    ================================================== */

    function abrirPainel() {

        painel.classList.remove("oculto");

        botaoAbrir.setAttribute(
            "aria-expanded",
            "true"
        );

        botaoAbrir.setAttribute(
            "aria-label",
            "Fechar opções de acessibilidade"
        );

        botaoFechar.focus();

    }

    function fecharPainel(restaurarFoco = false) {

        painel.classList.add("oculto");

        botaoAbrir.setAttribute(
            "aria-expanded",
            "false"
        );

        botaoAbrir.setAttribute(
            "aria-label",
            "Abrir opções de acessibilidade"
        );

        if (restaurarFoco) {

            botaoAbrir.focus();

        }

    }

    botaoAbrir.addEventListener("click", () => {

        if (painel.classList.contains("oculto")) {

            abrirPainel();

        } else {

            fecharPainel(true);

        }

    });

    botaoFechar.addEventListener("click", () => {

        fecharPainel(true);

    });

    document.addEventListener("click", evento => {

        if (!container.contains(evento.target)) {

            fecharPainel();

        }

    });

    document.addEventListener("keydown", evento => {

        if (
            evento.key === "Escape" &&
            !painel.classList.contains("oculto")
        ) {

            fecharPainel(true);

        }

    });

    /* ==================================================
       04. TAMANHO DO TEXTO
    ================================================== */

    const seletorTextos = [
        "h1", "h2", "h3", "h4", "h5", "h6",
        "p", "small", "a", "label", "button",
        "input", "select", "textarea",
        "figcaption", "li", "blockquote",
        "strong", "em", "span"
    ].join(", ");

    const fontesOriginais = new Map();

    function obterElementosTexto() {

        return Array.from(
            document.querySelectorAll(seletorTextos)
        ).filter(elemento => {

            return !elemento.closest(
                ".acessibilidade-container, " +
                "[aria-hidden='true'], [vw], .bi"
            );

        });

    }

    /* Restaurar os estilos originais */

    function restaurarFontesOriginais() {

        fontesOriginais.forEach((original, elemento) => {

            if (original.valor) {

                elemento.style.setProperty(
                    "font-size",
                    original.valor,
                    original.prioridade
                );

            } else {

                elemento.style.removeProperty("font-size");

            }

        });

    }

    /* Registrar os tamanhos naturais da página */

    function registrarFontesOriginais() {

        restaurarFontesOriginais();

        fontesOriginais.clear();

        obterElementosTexto().forEach(elemento => {

            const tamanho = parseFloat(
                getComputedStyle(elemento).fontSize
            );

            if (!Number.isFinite(tamanho)) return;

            fontesOriginais.set(elemento, {

                tamanho: tamanho,

                valor: elemento.style.getPropertyValue(
                    "font-size"
                ),

                prioridade: elemento.style.getPropertyPriority(
                    "font-size"
                )

            });

        });

    }

    /* Aplicar a porcentagem sobre o tamanho original */

    function atualizarFonte() {

        if (fontesOriginais.size === 0) {

            registrarFontesOriginais();

        }

        const escala = configuracoes.tamanhoFonte / 100;

        if (escala === 1) {

            restaurarFontesOriginais();

        } else {

            fontesOriginais.forEach((original, elemento) => {

                const novoTamanho = original.tamanho * escala;

                elemento.style.setProperty(
                    "font-size",
                    `${novoTamanho}px`,
                    "important"
                );

            });

        }

        porcentagem.textContent =
            `${configuracoes.tamanhoFonte}%`;

        botaoAumentar.disabled =
            configuracoes.tamanhoFonte >= 200;

        botaoDiminuir.disabled =
            configuracoes.tamanhoFonte <= 80;

    }

    /* Aumentar fonte */

    botaoAumentar.addEventListener("click", () => {

        configuracoes.tamanhoFonte = Math.min(
            200,
            configuracoes.tamanhoFonte + 10
        );

        atualizarFonte();

        salvarConfiguracoes();

    });

    /* Diminuir fonte */

    botaoDiminuir.addEventListener("click", () => {

        configuracoes.tamanhoFonte = Math.max(
            80,
            configuracoes.tamanhoFonte - 10
        );

        atualizarFonte();

        salvarConfiguracoes();

    });

    /* Recalcular ao mudar a largura da tela */

    let temporizadorResize;

    window.addEventListener("resize", () => {

        clearTimeout(temporizadorResize);

        temporizadorResize = setTimeout(() => {

            registrarFontesOriginais();

            atualizarFonte();

        }, 150);

    });

    /* Atualizar após o carregamento das fontes */

    document.fonts?.ready.then(() => {

        registrarFontesOriginais();

        atualizarFonte();

    });

    /* ==================================================
       05. CONTROLE DE VÍDEOS E MOVIMENTOS
    ================================================== */

    function movimentosDesativados() {

        return configuracoes.semAnimacoes ||
               configuracoes.modoSimplificado ||
               window.matchMedia(
                   "(prefers-reduced-motion: reduce)"
               ).matches;

    }

    function controlarVideos() {

        document.querySelectorAll("video")
            .forEach(video => {

                if (movimentosDesativados()) {

                    video.autoplay = false;

                    video.pause();

                    video.controls = true;

                }

            });

    }

    // Impede reprodução automática de vídeos
    // adicionados posteriormente ao portfólio.

    const observadorVideos = new MutationObserver(
        alteracoes => {

            if (!movimentosDesativados()) return;

            const possuiVideo = alteracoes.some(
                alteracao =>

                    Array.from(alteracao.addedNodes)
                        .some(no =>

                            no.nodeType === 1 &&
                            (
                                no.matches("video") ||
                                no.querySelector("video")
                            )

                        )
            );

            if (possuiVideo) {

                controlarVideos();

            }

        }
    );

    observadorVideos.observe(document.body, {

        childList: true,
        subtree: true

    });

    /* ==================================================
       06. OPÇÕES VISUAIS
    ================================================== */

const opcoes = [

    {
        id: "alto-contraste",
        chave: "altoContraste",
        classe: "alto-contraste"
    },

    {
        id: "fonte-legivel",
        chave: "fonteLegivel",
        classe: "fonte-legivel"
    },

    {
        id: "espacamento-texto",
        chave: "espacamentoTexto",
        classe: "espacamento-texto"
    },

    {
        id: "pausar-animacoes",
        chave: "semAnimacoes",
        classe: "sem-animacoes"
    },

    {
        id: "modo-simplificado",
        chave: "modoSimplificado",
        classe: "modo-simplificado"
    },

    {
        id: "destacar-interacoes",
        chave: "destacarInteracoes",
        classe: "destacar-interacoes"
    },

    {
        id: "cursor-ampliado",
        chave: "cursorAmpliado",
        classe: "cursor-ampliado"
    }

];

    function aplicarConfiguracoes() {

        opcoes.forEach(opcao => {

            const ativado =
                configuracoes[opcao.chave];

            document.body.classList.toggle(
                opcao.classe,
                ativado
            );

            const botao = document.getElementById(
                opcao.id
            );

            botao.setAttribute(
                "aria-pressed",
                String(ativado)
            );

        });

        atualizarFonte();
        controlarVideos();

    }

    opcoes.forEach(opcao => {

        const botao = document.getElementById(
            opcao.id
        );

        botao.addEventListener("click", () => {

            configuracoes[opcao.chave] =
                !configuracoes[opcao.chave];

            aplicarConfiguracoes();

            salvarConfiguracoes();

        });

    });

   /* ==================================================
   07. LEITURA EM VOZ ALTA
================================================== */

const leituraDisponivel =
    "speechSynthesis" in window &&
    "SpeechSynthesisUtterance" in window;

let lendo = false;
let elementoAtual = null;
let temporizadorLeitura = null;

const seletorLeitura =
    "h1, h2, h3, h4, h5, h6, p, " +
    "figcaption, blockquote, label, a, button, " +
    "li, img, [role='button']";

function atualizarBotaoLeitura() {

    botaoLeitura.setAttribute(
        "aria-pressed",
        String(lendo)
    );

    botaoLeitura.querySelector("span").textContent =
        lendo ? "Parar leitura" : "Leitura em voz alta";

    botaoLeitura.querySelector("i").className =
        lendo ? "bi bi-stop-circle" : "bi bi-volume-up";

}

function limparLeitura() {

    clearTimeout(temporizadorLeitura);

    if (leituraDisponivel) {
        window.speechSynthesis.cancel();
    }

    if (elementoAtual) {
        elementoAtual.classList.remove("Texto-Em-Leitura");
    }

    elementoAtual = null;

}

function pararLeitura() {

    lendo = false;

    limparLeitura();

    document.body.classList.remove("leitura-ativa");

    atualizarBotaoLeitura();

}

function iniciarLeitura() {

    if (!leituraDisponivel) {

        mensagem.textContent =
            "Seu navegador não oferece leitura em voz alta.";

        return;

    }

    lendo = true;

    document.body.classList.add("leitura-ativa");

    atualizarBotaoLeitura();

    mensagem.textContent =
        "Passe o mouse sobre um texto para ouvi-lo.";

}

function lerElemento(alvo) {

    if (!lendo || !(alvo instanceof Element)) return;

    const elemento = alvo.closest(seletorLeitura);

    if (!elemento) {
        limparLeitura();
        return;
    }

    if (elemento.closest(
        ".acessibilidade-container, [aria-hidden='true'], [hidden]"
    )) {
        limparLeitura();
        return;
    }

    if (elemento === elementoAtual) return;

    limparLeitura();

    const texto = (
        elemento.getAttribute("aria-label") ||
        elemento.getAttribute("alt") ||
        elemento.innerText ||
        elemento.getAttribute("title") ||
        ""
    ).trim();

    if (!texto) return;

    elementoAtual = elemento;

    elemento.classList.add("Texto-Em-Leitura");

    temporizadorLeitura = setTimeout(() => {

        if (!lendo || elementoAtual !== elemento) return;

        const fala = new SpeechSynthesisUtterance(texto);

        fala.lang = "pt-BR";
        fala.rate = 0.95;
        fala.pitch = 1;
        fala.volume = 1;

        const vozBrasileira =
            window.speechSynthesis.getVoices().find(
                voz => voz.lang === "pt-BR"
            );

        if (vozBrasileira) {
            fala.voice = vozBrasileira;
        }

        window.speechSynthesis.speak(fala);

    }, 400);

}

document.addEventListener("pointerover", evento => {

    if (evento.pointerType === "mouse") {
        lerElemento(evento.target);
    }

});

document.addEventListener("focusin", evento => {

    lerElemento(evento.target);

});

document.addEventListener("pointerup", evento => {

    if (evento.pointerType === "touch") {
        lerElemento(evento.target);
    }

});

document.addEventListener("pointerout", evento => {

    if (!lendo || evento.pointerType !== "mouse") return;

    if (
        elementoAtual &&
        !elementoAtual.contains(evento.relatedTarget)
    ) {
        limparLeitura();
    }

});

window.addEventListener("pagehide", pararLeitura);

botaoLeitura.addEventListener("click", () => {

    if (lendo) {

        pararLeitura();

        mensagem.textContent = "Leitura desativada.";

    } else {

        iniciarLeitura();

    }

});

    /* ==================================================
       08. RESTAURAR CONFIGURAÇÕES
    ================================================== */

    botaoRestaurar.addEventListener("click", () => {

        pararLeitura();

        configuracoes = {
            ...configuracoesPadrao
        };

        aplicarConfiguracoes();

        salvarConfiguracoes();

        mensagem.textContent =
            "Configurações restauradas com sucesso.";

    });

    /* ==================================================
       09. INICIALIZAÇÃO
    ================================================== */

    recuperarConfiguracoes();

    aplicarConfiguracoes();

    document.fonts?.ready.then(() => {

        atualizarFonte();

    });

})();