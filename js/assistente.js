/* =========================================
   ASSISTENTE CRIATIVO E FORMULÁRIO
========================================= */

(function () {

    const formulario = document.getElementById("Encomenda-Forms");
    const abrirFormulario = document.getElementById("Orcamento-Abrir");
    const abrirAssistente = document.getElementById("Assistente-Abrir");
    const campoTipo = document.getElementById("tipo-arte");
    const campoIdeia = document.getElementById("ideia");

    if (!formulario || !abrirFormulario || !abrirAssistente ||
        !campoTipo || !campoIdeia) return;

    /* =====================================
       ABRIR E RECOLHER FORMULÁRIO
    ===================================== */

    function alterarFormulario(aberto) {

        formulario.hidden = !aberto;

        abrirFormulario.setAttribute("aria-expanded", aberto);

        abrirFormulario.querySelector("span").textContent =
            aberto ? "Recolher formulário" : "Peça seu orçamento";

    }

    abrirFormulario.addEventListener("click", function () {

        alterarFormulario(formulario.hidden);

    });

    alterarFormulario(false);

    /* =====================================
       PERGUNTAS POR TIPO DE ARTE
    ===================================== */

    const categorias = {

        pinturas: {

            nome: "Pintura",
            icone: "palette",

            perguntas: [

                {
                    titulo: "O que você gostaria de pintar?",
                    campo: "Tema",
                    opcoes: ["Retrato", "Animal", "Paisagem", "Personagem", "Outra ideia"]
                },

                {
                    titulo: "Qual formato você prefere?",
                    campo: "Formato",
                    opcoes: ["Quadrado", "Vertical", "Horizontal"]
                },

                {
                    titulo: "Qual tamanho você imagina?",
                    campo: "Tamanho",
                    opcoes: ["Pequeno", "Médio", "Grande", "Outro tamanho"]
                },

                {
                    titulo: "Como deve ser o fundo?",
                    campo: "Fundo",
                    opcoes: ["Simples", "Cenário detalhado", "Abstrato", "Outra ideia"]
                }

            ]

        },

        desenhos: {

            nome: "Desenho no papel",
            icone: "pencil",

            perguntas: [

                {
                    titulo: "O que você gostaria de desenhar?",
                    campo: "Tema",
                    opcoes: ["Retrato", "Animal", "Personagem", "Paisagem", "Outra ideia"]
                },

                {
                    titulo: "Qual acabamento você prefere?",
                    campo: "Acabamento",
                    opcoes: ["Preto e branco", "Colorido"]
                },

                {
                    titulo: "Qual tamanho você imagina?",
                    campo: "Tamanho",
                    opcoes: ["A5", "A4", "A3", "Outro tamanho"]
                },

                {
                    titulo: "Como deve ser o fundo?",
                    campo: "Fundo",
                    opcoes: ["Sem fundo", "Simples", "Detalhado", "Outra ideia"]
                }

            ]

        },

        ilustracoes: {

            nome: "Ilustração digital",
            icone: "display",

            perguntas: [

                {
                    titulo: "O que você gostaria de ilustrar?",
                    campo: "Tema",
                    opcoes: ["Retrato", "Personagem", "Animal", "Paisagem", "Outra ideia"]
                },

                {
                    titulo: "Qual enquadramento você prefere?",
                    campo: "Enquadramento",
                    opcoes: ["Rosto", "Meio corpo", "Corpo inteiro", "Composição livre"],
                    condicao: respostas =>
                        ["Retrato", "Personagem", "Animal"].includes(respostas.Tema)
                },

                {
                    titulo: "Quantas pessoas, personagens ou animais?",
                    campo: "Quantidade",
                    opcoes: ["Um", "Dois", "Três ou mais"],
                    condicao: respostas =>
                        ["Retrato", "Personagem", "Animal"].includes(respostas.Tema)
                },

                {
                    titulo: "Como deve ser o fundo?",
                    campo: "Fundo",
                    opcoes: ["Transparente", "Cor sólida", "Cenário ilustrado", "Outra ideia"]
                }

            ]

        },

        artesanato: {

            nome: "Artesanato",
            icone: "hand-index",

            perguntas: [

                {
                    titulo: "Qual peça você imagina?",
                    campo: "Peça",
                    opcoes: ["Objeto personalizado", "Escultura", "Peça decorativa", "Outra ideia"]
                },

                {
                    titulo: "Você já possui o objeto?",
                    campo: "Objeto disponível",
                    opcoes: ["Sim", "Não"],
                    condicao: respostas =>
                        respostas.Peça === "Objeto personalizado"
                },

                {
                    titulo: "Qual tamanho você imagina?",
                    campo: "Tamanho",
                    opcoes: ["Pequeno", "Médio", "Grande", "Outro tamanho"]
                },

                {
                    titulo: "Qual acabamento você prefere?",
                    campo: "Acabamento",
                    opcoes: ["Simples", "Detalhado", "Outra ideia"]
                }

            ]

        },

        design: {

            nome: "Estampas e design",
            icone: "brush",

            perguntas: [

                {
                    titulo: "Onde a arte será aplicada?",
                    campo: "Aplicação",
                    opcoes: ["Camiseta", "Caneca", "Material impresso", "Outro suporte"]
                },

                {
                    titulo: "Qual composição você prefere?",
                    campo: "Composição",
                    opcoes: ["Texto", "Ilustração", "Texto e ilustração"]
                },

                {
                    titulo: "Qual é a cor do suporte?",
                    campo: "Cor do suporte",
                    opcoes: ["Claro", "Escuro", "Colorido"]
                },

                {
                    titulo: "Você já sabe as dimensões?",
                    campo: "Dimensões",
                    opcoes: ["Sim", "Não"],
                    complemento: "Sim"
                }

            ]

        },

        outros: {

            nome: "Outra ideia",
            icone: "stars",

            perguntas: [

                {
                    titulo: "Qual estilo você imagina?",
                    campo: "Estilo",
                    opcoes: ["Realista", "Ilustrativo", "Abstrato", "Minimalista", "Outra ideia"]
                },

                {
                    titulo: "Qual acabamento você prefere?",
                    campo: "Acabamento",
                    opcoes: ["Simples", "Detalhado", "Outra ideia"]
                }

            ]

        }

    };

    /* =====================================
       PALETA DE CORES
    ===================================== */

    const paleta = [

        ["Rosa", "#F54B91"],
        ["Lilás", "#AC87D5"],
        ["Azul", "#65BDE5"],
        ["Verde", "#83B65B"],
        ["Amarelo", "#F9CF53"],
        ["Laranja", "#F5A16C"],
        ["Vermelho", "#D74A4A"],
        ["Bege", "#E5D3B7"],
        ["Marrom", "#865E43"],
        ["Cinza", "#999999"],
        ["Preto", "#222222"],
        ["Branco", "#FFFFFF"]

    ];

    /* =====================================
       CRIAÇÃO DA JANELA
    ===================================== */

    const janela = document.createElement("dialog");

    janela.id = "Assistente-Janela";
    janela.className = "Janela-Criativa";

    janela.setAttribute("aria-labelledby", "Assistente-Titulo");

    janela.innerHTML = `
        <div class="Criativa-Cabecalho">

            <i class="bi bi-stars" aria-hidden="true"></i>

            <div>
                <h2 id="Assistente-Titulo">Assistente Criativo</h2>
                <p>Vamos construir sua ideia juntos!</p>
            </div>

            <button type="button"
                    class="Criativa-Fechar"
                    aria-label="Fechar assistente">
                <i class="bi bi-x-lg" aria-hidden="true"></i>
            </button>

        </div>

        <div class="Criativa-Faixa" aria-hidden="true"></div>

        <div class="Criativa-Corpo">

            <div class="Assistente-Indicador" aria-live="polite"></div>

            <div class="Assistente-Progresso" aria-hidden="true"></div>

            <div id="Assistente-Conteudo"></div>

            <div class="Assistente-Rodape">

                <button type="button"
                        id="Assistente-Voltar"
                        class="Criativa-Botao Secundario">
                    Voltar
                </button>

                <button type="button"
                        id="Assistente-Pular"
                        class="Assistente-Pular">
                    Pular pergunta
                </button>

                <button type="button"
                        id="Assistente-Continuar"
                        class="Criativa-Botao">
                    Continuar
                </button>

            </div>

            <p class="Assistente-Observacao">
                Você poderá editar sua descrição depois.
            </p>

        </div>
    `;

    document.body.appendChild(janela);

    const conteudo = janela.querySelector("#Assistente-Conteudo");
    const indicador = janela.querySelector(".Assistente-Indicador");
    const progresso = janela.querySelector(".Assistente-Progresso");
    const voltar = janela.querySelector("#Assistente-Voltar");
    const continuar = janela.querySelector("#Assistente-Continuar");
    const pular = janela.querySelector("#Assistente-Pular");

    let tipo = "";
    let etapa = -1;
    let respostas = {};
    let complementos = {};
    let cores = new Set();
    let artistaEscolhe = false;
    let detalhes = "";
    let blocoAnterior = "";

    /* =====================================
       ORGANIZAÇÃO DAS ETAPAS
    ===================================== */

    function obterPerguntas() {

        if (!categorias[tipo]) return [];

        return categorias[tipo].perguntas.filter(pergunta => {

            return !pergunta.condicao || pergunta.condicao(respostas);

        });

    }

    function obterEtapas() {

        return [
            ...obterPerguntas(),
            { especial: "cores" },
            { especial: "detalhes" }
        ];

    }

    function limparRespostas() {

        respostas = {};
        complementos = {};
        cores = new Set();
        artistaEscolhe = false;
        detalhes = "";

    }

    function selecionarTipo(novoTipo) {

        if (tipo !== novoTipo) {

            tipo = novoTipo;
            limparRespostas();

        }

        renderizar();

    }

    /* =====================================
       CRIAR BOTÕES DE ALTERNATIVAS
    ===================================== */

    function criarOpcao(texto, selecionada, icone, acao) {

        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "Assistente-Opcao";

        botao.setAttribute("aria-pressed", selecionada);

        const simbolo = document.createElement("i");

        simbolo.className = "bi bi-" + icone;
        simbolo.setAttribute("aria-hidden", "true");

        const legenda = document.createElement("span");

        legenda.textContent = texto;

        botao.append(simbolo, legenda);

        botao.addEventListener("click", acao);

        return botao;

    }

    function criarTitulo(texto, ajuda) {

        const titulo = document.createElement("h3");

        titulo.id = "Assistente-Pergunta";
        titulo.textContent = texto;
        titulo.tabIndex = -1;

        conteudo.appendChild(titulo);

        if (ajuda) {

            const paragrafo = document.createElement("p");

            paragrafo.className = "Assistente-Ajuda";
            paragrafo.textContent = ajuda;

            conteudo.appendChild(paragrafo);

        }

    }

    /* =====================================
       ESCOLHA DO TIPO DE ARTE
    ===================================== */

    function mostrarCategorias() {

        criarTitulo(
            "O que você gostaria de encomendar?",
            "Escolha o tipo de arte."
        );

        const opcoes = document.createElement("div");

        opcoes.className = "Assistente-Opcoes Categorias";

        Object.entries(categorias).forEach(([valor, categoria]) => {

            const botao = criarOpcao(
                categoria.nome,
                tipo === valor,
                categoria.icone,
                () => selecionarTipo(valor)
            );

            opcoes.appendChild(botao);

        });

        conteudo.appendChild(opcoes);

    }

    /* =====================================
       PERGUNTAS E ALTERNATIVAS
    ===================================== */

    function mostrarPergunta(pergunta) {

        criarTitulo(
            pergunta.titulo,
            "Selecione a opção que mais combina com sua ideia."
        );

        const opcoes = document.createElement("div");

        opcoes.className = "Assistente-Opcoes";

        pergunta.opcoes.forEach(opcao => {

            const selecionada = respostas[pergunta.campo] === opcao;

            const botao = criarOpcao(
                opcao,
                selecionada,
                selecionada ? "check-circle-fill" : "circle",
                function () {

                    if (respostas[pergunta.campo] !== opcao) {

                        delete complementos[pergunta.campo];

                    }

                    respostas[pergunta.campo] = opcao;

                    if (pergunta.campo === "Tema") {

                        delete respostas.Enquadramento;
                        delete respostas.Quantidade;

                    }

                    if (pergunta.campo === "Peça") {

                        delete respostas["Objeto disponível"];

                    }

                    renderizar();

                }
            );

            opcoes.appendChild(botao);

        });

        conteudo.appendChild(opcoes);

        const resposta = respostas[pergunta.campo] || "";

        const precisaComplemento =
            resposta.startsWith("Outra") ||
            resposta.startsWith("Outro") ||
            (pergunta.complemento && resposta === pergunta.complemento);

        if (precisaComplemento) {

            const texto = document.createElement("textarea");

            texto.className = "Assistente-Texto";
            texto.placeholder = "Conte um pouco mais...";
            texto.setAttribute("aria-label", "Complemento da resposta");
            texto.value = complementos[pergunta.campo] || "";

            texto.addEventListener("input", function () {

                complementos[pergunta.campo] = texto.value;

            });

            conteudo.appendChild(texto);

        }

    }

    /* =====================================
       ESCOLHA DAS CORES
    ===================================== */

    function mostrarCores() {

        criarTitulo(
            "Quais cores você imagina?",
            "Você pode selecionar mais de uma cor."
        );

        const grade = document.createElement("div");

        grade.className = "Assistente-Cores";

        paleta.forEach(([nome, hexadecimal]) => {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "Assistente-Cor";

            botao.setAttribute("aria-pressed", cores.has(nome));

            const amostra = document.createElement("span");

            amostra.style.backgroundColor = hexadecimal;

            if (cores.has(nome)) {

                const icone = document.createElement("i");

                icone.className = "bi bi-check-lg";

                icone.style.color =
                    ["Preto", "Marrom", "Vermelho"].includes(nome)
                        ? "#FFFFFF"
                        : "#153029";

                amostra.appendChild(icone);

            }

            const legenda = document.createElement("span");

            legenda.textContent = nome;

            botao.append(amostra, legenda);

            botao.addEventListener("click", function () {

                artistaEscolhe = false;

                if (cores.has(nome)) {

                    cores.delete(nome);

                } else {

                    cores.add(nome);

                }

                renderizar();

            });

            grade.appendChild(botao);

        });

        conteudo.appendChild(grade);

        const amostras = document.createElement("div");

        amostras.className = "Assistente-Paleta";

        paleta.forEach(([nome, hexadecimal]) => {

            if (cores.has(nome)) {

                const cor = document.createElement("span");

                cor.style.backgroundColor = hexadecimal;
                cor.title = nome;

                amostras.appendChild(cor);

            }

        });

        conteudo.appendChild(amostras);

        const escolher = criarOpcao(
            "Deixar a artista escolher",
            artistaEscolhe,
            artistaEscolhe ? "check-circle-fill" : "circle",
            function () {

                cores.clear();
                artistaEscolhe = !artistaEscolhe;

                renderizar();

            }
        );

        escolher.style.width = "100%";

        conteudo.appendChild(escolher);

    }

    /* =====================================
       DETALHES ADICIONAIS
    ===================================== */

    function mostrarDetalhes() {

        criarTitulo(
            "Algum detalhe especial?",
            "Tem algo que não pode faltar ou que você prefere evitar?"
        );

        const texto = document.createElement("textarea");

        texto.className = "Assistente-Texto";
        texto.placeholder = "Escreva aqui, se desejar...";
        texto.setAttribute("aria-label", "Detalhes adicionais");
        texto.value = detalhes;

        texto.addEventListener("input", function () {

            detalhes = texto.value;

        });

        conteudo.appendChild(texto);

    }

    /* =====================================
       ATUALIZIZAR A INTERFACE
    ===================================== */

    function renderizar() {

        conteudo.replaceChildren();
        progresso.replaceChildren();
        indicador.replaceChildren();

        const etapas = obterEtapas();

        const total = etapas.length;

        const numero = document.createElement("span");

        numero.textContent =
            etapa === -1
                ? "Tipo de arte"
                : `Etapa ${etapa + 1} de ${total}`;

        const categoria = document.createElement("span");

        categoria.textContent = categorias[tipo]?.nome || "";

        indicador.append(numero, categoria);

        if (etapa >= 0) {

            for (let i = 0; i < total; i++) {

                const barra = document.createElement("span");

                if (i <= etapa) barra.classList.add("Ativo");

                progresso.appendChild(barra);

            }

        }

        continuar.disabled = etapa === -1 && !tipo;

        pular.hidden = etapa === -1 || etapa === total - 1;

        continuar.textContent =
            etapa === total - 1
                ? "Adicionar à descrição"
                : "Continuar";

        if (etapa === -1) {

            mostrarCategorias();

        } else if (etapas[etapa]?.especial === "cores") {

            mostrarCores();

        } else if (etapas[etapa]?.especial === "detalhes") {

            mostrarDetalhes();

        } else if (etapas[etapa]) {

            mostrarPergunta(etapas[etapa]);

        }

    }

    function focarPergunta() {

        conteudo.querySelector("h3")?.focus();

    }

    /* =====================================
       GERAR DESCRIÇÃO
    ===================================== */

    function finalizar() {

        const linhas = [];

        linhas.push("Tipo de arte: " + categorias[tipo].nome);

        obterPerguntas().forEach(pergunta => {

            const resposta = respostas[pergunta.campo];

            const complemento =
                complementos[pergunta.campo]?.trim();

            if (resposta) {

                linhas.push(
                    pergunta.campo + ": " +
                    resposta +
                    (complemento ? " — " + complemento : "")
                );

            }

        });

        if (cores.size > 0) {

            linhas.push("Cores: " + [...cores].join(", "));

        } else if (artistaEscolhe) {

            linhas.push("Cores: A critério da artista");

        }

        if (detalhes.trim()) {

            linhas.push("Detalhes adicionais: " + detalhes.trim());

        }

        const descricao = linhas.join("\n");

        let textoExistente = campoIdeia.value;

        // Evita repetir a descrição gerada anteriormente.

        if (blocoAnterior && textoExistente.includes(blocoAnterior)) {

            textoExistente = textoExistente.replace(blocoAnterior, "");

        }

        campoIdeia.value = [
            textoExistente.trim(),
            descricao
        ].filter(Boolean).join("\n\n");

        blocoAnterior = descricao;

        campoTipo.value = tipo;

        campoTipo.dispatchEvent(
            new Event("change", { bubbles: true })
        );

        campoIdeia.dispatchEvent(
            new Event("input", { bubbles: true })
        );

        janela.close();

        campoIdeia.focus();

    }

    /* =====================================
       NAVEGAÇÃO
    ===================================== */

    continuar.addEventListener("click", function () {

        if (etapa === -1 && !tipo) return;

        const etapas = obterEtapas();

        if (etapa >= etapas.length - 1) {

            finalizar();

        } else {

            etapa++;

            renderizar();
            focarPergunta();

        }

    });

    voltar.addEventListener("click", function () {

        if (etapa === -1) {

            janela.close();
            return;

        }

        etapa--;

        renderizar();
        focarPergunta();

    });

    pular.addEventListener("click", function () {

        const atual = obterEtapas()[etapa];

        if (atual?.campo) {

            delete respostas[atual.campo];
            delete complementos[atual.campo];

            if (atual.campo === "Tema") {

                delete respostas.Enquadramento;
                delete respostas.Quantidade;

            }

            if (atual.campo === "Peça") {

                delete respostas["Objeto disponível"];

            }

        }

        if (atual?.especial === "cores") {

            cores.clear();
            artistaEscolhe = false;

        }

        etapa++;

        renderizar();
        focarPergunta();

    });

    /* =====================================
       ABRIR E FECHAR JANELA
    ===================================== */

    abrirAssistente.addEventListener("click", function () {

        const selecionado = campoTipo.value;

        if (selecionado !== tipo) {

            tipo = categorias[selecionado] ? selecionado : "";

            limparRespostas();

        }

        etapa = tipo ? 0 : -1;

        renderizar();

        janela.showModal();

        document.body.classList.add("janela-criativa-aberta");

        focarPergunta();

    });

    janela.querySelector(".Criativa-Fechar")
        .addEventListener("click", () => janela.close());

    janela.addEventListener("close", function () {

        document.body.classList.remove("janela-criativa-aberta");

    });

})();