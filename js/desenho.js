/* =========================================
   EDITOR DE DESENHOS
========================================= */

(function () {

    const abrir = document.getElementById("Desenho-Abrir");

    if (!abrir) return;

    /* =====================================
       CRIAR JANELA
    ===================================== */

    const janela = document.createElement("dialog");

    janela.id = "Desenho-Janela";
    janela.className = "Janela-Criativa";

    janela.setAttribute("aria-labelledby", "Desenho-Titulo");

    janela.innerHTML = `

        <div class="Criativa-Cabecalho">

            <i class="bi bi-palette" aria-hidden="true"></i>

            <div>
                <h2 id="Desenho-Titulo">Desenhe sua ideia</h2>
                <p>Transforme sua imaginação em uma referência.</p>
            </div>

            <button type="button"
                    class="Criativa-Fechar"
                    aria-label="Fechar editor de desenhos">

                <i class="bi bi-x-lg" aria-hidden="true"></i>

            </button>

        </div>

        <div class="Criativa-Faixa" aria-hidden="true"></div>

        <div class="Criativa-Corpo">

            <p class="Desenho-Introducao">
                Faça um esboço ou importe uma imagem para mostrar sua ideia.
                Não precisa ser perfeito!
            </p>

            <div class="Desenho-Barra">

                <button type="button" class="Desenho-Ferramenta"
                        data-ferramenta="lapis" aria-pressed="true">
                    <i class="bi bi-pencil" aria-hidden="true"></i>
                    Lápis
                </button>

                <button type="button" class="Desenho-Ferramenta"
                        data-ferramenta="borracha" aria-pressed="false">
                    <i class="bi bi-eraser" aria-hidden="true"></i>
                    Borracha
                </button>

                <button type="button" class="Desenho-Ferramenta"
                        data-ferramenta="linha" aria-pressed="false">
                    <i class="bi bi-slash-lg" aria-hidden="true"></i>
                    Linha
                </button>

                <button type="button" class="Desenho-Ferramenta"
                        data-ferramenta="retangulo" aria-pressed="false">
                    <i class="bi bi-square" aria-hidden="true"></i>
                    Retângulo
                </button>

                <button type="button" class="Desenho-Ferramenta"
                        data-ferramenta="circulo" aria-pressed="false">
                    <i class="bi bi-circle" aria-hidden="true"></i>
                    Círculo
                </button>

                <button type="button" class="Desenho-Ferramenta"
                        data-ferramenta="texto" aria-pressed="false">
                    <i class="bi bi-fonts" aria-hidden="true"></i>
                    Texto
                </button>

                <button type="button" class="Desenho-Ferramenta"
                        id="Desenho-Importar">
                    <i class="bi bi-image" aria-hidden="true"></i>
                    Importar
                </button>

                <button type="button" class="Desenho-Ferramenta"
                        id="Desenho-Desfazer">
                    <i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i>
                    Desfazer
                </button>

                <button type="button" class="Desenho-Ferramenta"
                        id="Desenho-Refazer">
                    <i class="bi bi-arrow-clockwise" aria-hidden="true"></i>
                    Refazer
                </button>

                <button type="button" class="Desenho-Ferramenta"
                        id="Desenho-Limpar">
                    <i class="bi bi-trash3" aria-hidden="true"></i>
                    Limpar
                </button>

            </div>

            <div class="Desenho-Ajustes">

                <div class="Desenho-Ajuste">

                    <label for="Desenho-Cor">Cor</label>

                    <input type="color"
                           id="Desenho-Cor"
                           value="#222222">

                </div>

                <div class="Desenho-Ajuste">

                    <label for="Desenho-Espessura">Traço</label>

                    <input type="range"
                           id="Desenho-Espessura"
                           min="2"
                           max="40"
                           value="6">

                    <span id="Desenho-Espessura-Valor">6 px</span>

                </div>

            </div>

            <div class="Desenho-Paleta"></div>

            <div class="Desenho-Texto-Campo" hidden>

                <label for="Desenho-Texto">Texto do desenho</label>

                <input type="text"
                       id="Desenho-Texto"
                       maxlength="80"
                       placeholder="Digite seu texto...">

                <small>Depois, toque no local onde deseja inserir o texto.</small>

            </div>

            <div class="Desenho-Papel">

                <canvas id="Desenho-Canvas"
                        width="1000"
                        height="700"
                        aria-label="Área para desenhar com mouse ou toque">

                    Seu navegador não suporta a ferramenta de desenho.

                </canvas>

            </div>

            <input type="file"
                   id="Desenho-Arquivo"
                   accept="image/jpeg,image/png,image/webp"
                   hidden>

            <p id="Desenho-Mensagem" role="status">
                Escolha uma ferramenta e comece a desenhar.
            </p>

            <div class="Desenho-Rodape">

                <button type="button"
                        id="Desenho-Salvar"
                        class="Criativa-Botao Secundario">

                    <i class="bi bi-download" aria-hidden="true"></i>
                    Salvar desenho

                </button>

                <button type="button"
                        id="Desenho-Anexar"
                        class="Criativa-Botao">

                    <i class="bi bi-check-lg" aria-hidden="true"></i>
                    Anexar ao orçamento

                </button>

            </div>

        </div>

    `;

    document.body.appendChild(janela);

    /* =====================================
       ELEMENTOS E CONFIGURAÇÕES
    ===================================== */

    const canvas = janela.querySelector("#Desenho-Canvas");

    const ctx = canvas.getContext("2d", {
        willReadFrequently: true
    });

    if (!ctx) {

        abrir.disabled = true;
        return;

    }

    const cor = janela.querySelector("#Desenho-Cor");
    const espessura = janela.querySelector("#Desenho-Espessura");
    const valorEspessura = janela.querySelector("#Desenho-Espessura-Valor");

    const campoTexto = janela.querySelector("#Desenho-Texto");
    const areaTexto = janela.querySelector(".Desenho-Texto-Campo");

    const arquivo = janela.querySelector("#Desenho-Arquivo");
    const mensagem = janela.querySelector("#Desenho-Mensagem");

    const desfazer = janela.querySelector("#Desenho-Desfazer");
    const refazer = janela.querySelector("#Desenho-Refazer");
    const anexar = janela.querySelector("#Desenho-Anexar");

    let ferramenta = "lapis";

    let desenhando = false;
    let ponteiroAtivo = null;
    let inicio = null;
    let ultimoPonto = null;
    let imagemTemporaria = null;
    let importando = false;

    const historico = [];
    const refeitos = [];

    const limiteHistorico = 15;

    /* =====================================
       PAPEL BRANCO
    ===================================== */

    function pintarFundo() {

        ctx.fillStyle = "#FFFFFF";

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

    }

    pintarFundo();

    /* =====================================
       HISTÓRICO
    ===================================== */

    function capturarImagem() {

        return ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        );

    }

    function atualizarBotoes() {

        desfazer.disabled = historico.length <= 1;

        refazer.disabled = refeitos.length === 0;

    }

    function salvarEstado() {

        historico.push(capturarImagem());

        if (historico.length > limiteHistorico) {

            historico.shift();

        }

        refeitos.length = 0;

        atualizarBotoes();

    }

    salvarEstado();

    desfazer.addEventListener("click", function () {

        if (desenhando || importando || historico.length <= 1) return;

        refeitos.push(historico.pop());

        ctx.putImageData(
            historico[historico.length - 1],
            0,
            0
        );

        atualizarBotoes();

    });

    refazer.addEventListener("click", function () {

        if (desenhando || importando || !refeitos.length) return;

        const estado = refeitos.pop();

        historico.push(estado);

        ctx.putImageData(estado, 0, 0);

        atualizarBotoes();

    });

    /* =====================================
       SELECIONAR FERRAMENTAS
    ===================================== */

    const ferramentas =
        janela.querySelectorAll("[data-ferramenta]");

    ferramentas.forEach(botao => {

        botao.addEventListener("click", function () {

            if (desenhando) return;

            ferramenta = botao.dataset.ferramenta;

            ferramentas.forEach(item => {

                item.setAttribute(
                    "aria-pressed",
                    item === botao
                );

            });

            areaTexto.hidden = ferramenta !== "texto";

            if (ferramenta === "texto") {

                campoTexto.focus();

                mensagem.textContent =
                    "Digite o texto e toque no papel para inseri-lo.";

            } else {

                mensagem.textContent =
                    "Ferramenta selecionada: " + botao.textContent.trim();

            }

        });

    });

    espessura.addEventListener("input", function () {

        valorEspessura.textContent =
            espessura.value + " px";

    });

    /* =====================================
       PALETA DE CORES
    ===================================== */

    const cores = [

        ["Preto", "#222222"],
        ["Branco", "#FFFFFF"],
        ["Rosa", "#F54B91"],
        ["Lilás", "#AC87D5"],
        ["Azul", "#65BDE5"],
        ["Verde", "#83B65B"],
        ["Amarelo", "#F9CF53"],
        ["Laranja", "#F5A16C"],
        ["Vermelho", "#D74A4A"],
        ["Marrom", "#865E43"]

    ];

    const paleta = janela.querySelector(".Desenho-Paleta");

    function atualizarPaleta() {

        paleta.querySelectorAll("button").forEach(botao => {

            botao.setAttribute(
                "aria-pressed",
                botao.dataset.cor.toLowerCase() === cor.value.toLowerCase()
            );

        });

    }

    cores.forEach(([nome, hexadecimal]) => {

        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "Desenho-Cor-Rapida";
        botao.style.backgroundColor = hexadecimal;
        botao.dataset.cor = hexadecimal;

        botao.title = nome;

        botao.setAttribute("aria-label", nome);

        botao.addEventListener("click", function () {

            cor.value = hexadecimal;

            atualizarPaleta();

        });

        paleta.appendChild(botao);

    });

    cor.addEventListener("input", atualizarPaleta);

    atualizarPaleta();

    /* =====================================
       COORDENADAS RESPONSIVAS
    ===================================== */

    function obterPosicao(evento) {

        const area = canvas.getBoundingClientRect();

        return {

            x: (evento.clientX - area.left) *
                canvas.width / area.width,

            y: (evento.clientY - area.top) *
                canvas.height / area.height

        };

    }

    function configurarTraco() {

        ctx.lineWidth = Number(espessura.value);

        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        ctx.strokeStyle =
            ferramenta === "borracha"
                ? "#FFFFFF"
                : cor.value;

        ctx.fillStyle = ctx.strokeStyle;

    }

    /* =====================================
       DESENHAR FORMAS
    ===================================== */

    function desenharForma(posicao) {

        ctx.putImageData(imagemTemporaria, 0, 0);

        configurarTraco();

        const largura = posicao.x - inicio.x;
        const altura = posicao.y - inicio.y;

        ctx.beginPath();

        if (ferramenta === "linha") {

            ctx.moveTo(inicio.x, inicio.y);
            ctx.lineTo(posicao.x, posicao.y);

        }

        if (ferramenta === "retangulo") {

            ctx.rect(
                inicio.x,
                inicio.y,
                largura,
                altura
            );

        }

        if (ferramenta === "circulo") {

            const raioX = Math.abs(largura / 2);
            const raioY = Math.abs(altura / 2);

            if (raioX > 0 && raioY > 0) {

                ctx.ellipse(
                    inicio.x + largura / 2,
                    inicio.y + altura / 2,
                    raioX,
                    raioY,
                    0,
                    0,
                    Math.PI * 2
                );

            }

        }

        ctx.stroke();

    }

    /* =====================================
       DESENHO COM MOUSE E TOQUE
    ===================================== */

    canvas.addEventListener("pointerdown", function (evento) {

        if (desenhando || importando) return;

        if (evento.pointerType === "mouse" && evento.button !== 0) return;

        evento.preventDefault();

        const posicao = obterPosicao(evento);

        configurarTraco();

        if (ferramenta === "texto") {

            const texto = campoTexto.value.trim();

            if (!texto) {

                mensagem.textContent =
                    "Digite o texto antes de tocar no papel.";

                campoTexto.focus();

                return;

            }

            ctx.fillStyle = cor.value;

            ctx.font =
                Math.max(18, Number(espessura.value) * 4) + "px sans-serif";

            ctx.textBaseline = "top";

            ctx.fillText(
                texto,
                posicao.x,
                posicao.y,
                Math.max(1, canvas.width - posicao.x)
            );

            salvarEstado();

            return;

        }

        desenhando = true;
        ponteiroAtivo = evento.pointerId;

        canvas.setPointerCapture(evento.pointerId);

        inicio = posicao;
        ultimoPonto = posicao;
        imagemTemporaria = capturarImagem();

        if (ferramenta === "lapis" || ferramenta === "borracha") {

            ctx.beginPath();

            ctx.arc(
                posicao.x,
                posicao.y,
                Number(espessura.value) / 2,
                0,
                Math.PI * 2
            );

            ctx.fill();

        }

    });

    canvas.addEventListener("pointermove", function (evento) {

        if (!desenhando || evento.pointerId !== ponteiroAtivo) return;

        evento.preventDefault();

        const posicao = obterPosicao(evento);

        if (ferramenta === "lapis" || ferramenta === "borracha") {

            configurarTraco();

            ctx.beginPath();

            ctx.moveTo(ultimoPonto.x, ultimoPonto.y);
            ctx.lineTo(posicao.x, posicao.y);

            ctx.stroke();

            ultimoPonto = posicao;

        } else {

            desenharForma(posicao);

        }

    });

    function finalizarTraco(evento) {

        if (!desenhando || evento.pointerId !== ponteiroAtivo) return;

        if (evento.type === "pointerup") {

            const posicao = obterPosicao(evento);

            if (ferramenta === "lapis" || ferramenta === "borracha") {

                configurarTraco();

                ctx.beginPath();
                ctx.moveTo(ultimoPonto.x, ultimoPonto.y);
                ctx.lineTo(posicao.x, posicao.y);
                ctx.stroke();

            } else {

                desenharForma(posicao);

            }

        }

        desenhando = false;

        if (canvas.hasPointerCapture(evento.pointerId)) {

            canvas.releasePointerCapture(evento.pointerId);

        }

        ponteiroAtivo = null;
        imagemTemporaria = null;

        salvarEstado();

    }

    canvas.addEventListener("pointerup", finalizarTraco);

    canvas.addEventListener("pointercancel", function (evento) {

        if (evento.pointerId !== ponteiroAtivo) return;

        if (imagemTemporaria) {

            ctx.putImageData(imagemTemporaria, 0, 0);

        }

        desenhando = false;
        ponteiroAtivo = null;
        imagemTemporaria = null;

    });

    /* =====================================
       IMPORTAR IMAGENS
    ===================================== */

    janela.querySelector("#Desenho-Importar")
        .addEventListener("click", function () {

            if (!desenhando && !importando) {

                arquivo.click();

            }

        });

    arquivo.addEventListener("change", function () {

        const imagemArquivo = arquivo.files[0];

        arquivo.value = "";

        if (!imagemArquivo || importando) return;

        const formatos = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!formatos.includes(imagemArquivo.type)) {

            mensagem.textContent =
                "Selecione uma imagem JPG, PNG ou WEBP.";

            return;

        }

        if (imagemArquivo.size > 5 * 1024 * 1024) {

            mensagem.textContent =
                "A imagem deve ter até 5 MB.";

            return;

        }

        importando = true;

        const url = URL.createObjectURL(imagemArquivo);

        const imagem = new Image();

        imagem.onload = function () {

            const escala = Math.min(
                canvas.width / imagem.width,
                canvas.height / imagem.height
            );

            const largura = imagem.width * escala;
            const altura = imagem.height * escala;

            pintarFundo();

            ctx.drawImage(
                imagem,
                (canvas.width - largura) / 2,
                (canvas.height - altura) / 2,
                largura,
                altura
            );

            salvarEstado();

            URL.revokeObjectURL(url);

            importando = false;

            mensagem.textContent =
                "Imagem importada! Agora você pode desenhar sobre ela.";

        };

        imagem.onerror = function () {

            URL.revokeObjectURL(url);

            importando = false;

            mensagem.textContent =
                "Não foi possível abrir essa imagem.";

        };

        imagem.src = url;

    });

    /* =====================================
       LIMPAR DESENHO
    ===================================== */

    janela.querySelector("#Desenho-Limpar")
        .addEventListener("click", function () {

            if (desenhando || importando) return;

            if (!confirm("Deseja limpar o desenho?")) return;

            pintarFundo();

            salvarEstado();

            mensagem.textContent =
                "Papel limpo. Você pode desfazer essa ação.";

        });

    /* =====================================
       VERIFICAR DESENHO
    ===================================== */

    function papelVazio() {

        const pixels = capturarImagem().data;

        for (let i = 0; i < pixels.length; i += 4) {

            if (
                pixels[i] !== 255 ||
                pixels[i + 1] !== 255 ||
                pixels[i + 2] !== 255
            ) {

                return false;

            }

        }

        return true;

    }

    /* =====================================
       SALVAR COMO PNG
    ===================================== */

    janela.querySelector("#Desenho-Salvar")
        .addEventListener("click", function () {

            if (desenhando || importando) return;

            if (papelVazio()) {

                mensagem.textContent =
                    "Faça um desenho antes de salvar.";

                return;

            }

            canvas.toBlob(function (blob) {

                if (!blob) {

                    mensagem.textContent =
                        "Não foi possível gerar o desenho.";

                    return;

                }

                const url = URL.createObjectURL(blob);

                const link = document.createElement("a");

                link.href = url;
                link.download = "minha-referencia.png";

                document.body.appendChild(link);

                link.click();
                link.remove();

                setTimeout(() => URL.revokeObjectURL(url), 1000);

                mensagem.textContent =
                    "O arquivo PNG foi preparado para download.";

            }, "image/png");

        });

    /* =====================================
       ANEXAR AO FORMULÁRIO EXISTENTE
    ===================================== */

    anexar.addEventListener("click", function () {

        if (desenhando || importando) return;

        if (papelVazio()) {

            mensagem.textContent =
                "Faça um desenho antes de anexar.";

            return;

        }

        if (
            typeof adicionarImagens !== "function" ||
            typeof imagensAnexo === "undefined"
        ) {

            mensagem.textContent =
                "Não foi possível acessar o sistema de anexos.";

            return;

        }

        if (imagensAnexo.length >= 5) {

            mensagem.textContent =
                "Você já possui 5 imagens. Remova um anexo para continuar.";

            return;

        }

        anexar.disabled = true;

        canvas.toBlob(function (blob) {

            anexar.disabled = false;

            if (!blob) {

                mensagem.textContent =
                    "Não foi possível gerar o arquivo.";

                return;

            }

            if (blob.size > 5 * 1024 * 1024) {

                mensagem.textContent =
                    "O desenho ultrapassou o limite de 5 MB.";

                return;

            }

            const imagem = new File(
                [blob],
                "desenho-" + Date.now() + ".png",
                { type: "image/png" }
            );

            adicionarImagens([imagem]);

            if (imagensAnexo.includes(imagem)) {

                mensagem.textContent =
                    "Desenho anexado ao orçamento!";

                janela.close();

                abrir.focus();

            } else {

                mensagem.textContent =
                    document.getElementById("Anexo-Erro")?.textContent ||
                    "Não foi possível anexar o desenho.";

            }

        }, "image/png");

    });

    /* =====================================
       ABRIR E FECHAR
    ===================================== */

    abrir.addEventListener("click", function () {

        janela.showModal();

        document.body.classList.add("janela-criativa-aberta");

    });

    janela.querySelector(".Criativa-Fechar")
        .addEventListener("click", () => janela.close());

    janela.addEventListener("close", function () {

        document.body.classList.remove("janela-criativa-aberta");

        if (desenhando && imagemTemporaria) {

            ctx.putImageData(imagemTemporaria, 0, 0);

        }

        desenhando = false;
        ponteiroAtivo = null;
        imagemTemporaria = null;

    });

})();