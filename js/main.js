/* ==================================================
   01. MENU HAMBÚRGUER
================================================== */

const btnHamburguer = document.querySelector("#Btn-Hamburguer");
const menuNav = document.querySelector("#Menu");
const linksMenu = document.querySelectorAll(".Menu-Botoes a");

btnHamburguer.addEventListener("click", () => {
    const estaAberto = menuNav.classList.toggle("ativo");
    btnHamburguer.classList.toggle("ativo");
    btnHamburguer.setAttribute("aria-expanded", estaAberto);
});

linksMenu.forEach(link => {
    link.addEventListener("click", () => {
        menuNav.classList.remove("ativo");
        btnHamburguer.classList.remove("ativo");
        btnHamburguer.setAttribute("aria-expanded", "false");
    });
});


/* ==================================================
   02. ANEXO DE IMAGENS
================================================== */

const areaAnexo = document.getElementById("Area-Anexo");
const inputAnexo = document.getElementById("referencias");
const previaAnexo = document.getElementById("Anexo-Previa");
const contadorAnexo = document.getElementById("Anexo-Contador");
const erroAnexo = document.getElementById("Anexo-Erro");

let imagensAnexo = [];

const limiteImagens = 5;
const limiteTamanho = 5 * 1024 * 1024;

const formatosPermitidos = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

inputAnexo.addEventListener("change", () => {
    adicionarImagens(inputAnexo.files);
});

areaAnexo.addEventListener("dragover", event => {
    event.preventDefault();
    areaAnexo.classList.add("arrastando");
});

areaAnexo.addEventListener("dragleave", () => {
    areaAnexo.classList.remove("arrastando");
});

areaAnexo.addEventListener("drop", event => {
    event.preventDefault();
    areaAnexo.classList.remove("arrastando");
    adicionarImagens(event.dataTransfer.files);
});

function adicionarImagens(arquivos) {
    const erros = [];

    for (const arquivo of arquivos) {

        if (imagensAnexo.length >= limiteImagens) {
            erros.push("Você pode enviar até 5 imagens.");
            break;
        }

        if (!formatosPermitidos.includes(arquivo.type)) {
            erros.push(`${arquivo.name}: formato não permitido.`);
            continue;
        }

        if (arquivo.size > limiteTamanho) {
            erros.push(`${arquivo.name}: excede o limite de 5 MB.`);
            continue;
        }

        const repetida = imagensAnexo.some(imagem =>
            imagem.name === arquivo.name &&
            imagem.size === arquivo.size &&
            imagem.lastModified === arquivo.lastModified
        );

        if (repetida) {
            erros.push(`${arquivo.name}: imagem já selecionada.`);
            continue;
        }

        imagensAnexo.push(arquivo);
    }

    erroAnexo.textContent = erros.join(" ");
    atualizarImagens();
}

function atualizarImagens() {

    previaAnexo.innerHTML = "";

    imagensAnexo.forEach((arquivo, indice) => {

        const div = document.createElement("div");
        div.className = "Anexo-Imagem";

        const img = document.createElement("img");
        const url = URL.createObjectURL(arquivo);

        img.src = url;
        img.alt = arquivo.name;

        img.onload = () => URL.revokeObjectURL(url);
        img.onerror = () => URL.revokeObjectURL(url);

        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "Anexo-Remover";
        botao.textContent = "×";

        botao.setAttribute(
            "aria-label",
            `Remover ${arquivo.name}`
        );

        botao.addEventListener("click", () => {
            imagensAnexo.splice(indice, 1);
            erroAnexo.textContent = "";
            atualizarImagens();
        });

        div.appendChild(img);
        div.appendChild(botao);
        previaAnexo.appendChild(div);
    });

    contadorAnexo.textContent =
        `${imagensAnexo.length} de 5 imagens selecionadas`;

    const transferencia = new DataTransfer();

    imagensAnexo.forEach(arquivo => {
        transferencia.items.add(arquivo);
    });

    inputAnexo.files = transferencia.files;
}


/* ==================================================
   03. FILTRAGEM DO PORTFÓLIO
================================================== */

const filtrosGaleria = document.querySelectorAll(
    "#Galeria-Menu [data-filtro]"
);

const gruposGaleria = document.querySelectorAll(
    "#Galeria-Menu [data-categoria]"
);

let filtroAtual = "todas";

const mensagemGaleria = document.createElement("p");

mensagemGaleria.id = "Galeria-Vazia";
mensagemGaleria.textContent = "Novas obras em breve!";
mensagemGaleria.hidden = true;

document.querySelector("#Galeria-Menu")
    .appendChild(mensagemGaleria);

function filtrarGaleria(filtro) {

    filtroAtual = filtro;

    let quantidadeObras = 0;

    filtrosGaleria.forEach(botao => {

        const selecionado =
            botao.dataset.filtro === filtro;

        botao.classList.toggle("ativo", selecionado);
        botao.setAttribute("aria-pressed", selecionado);
    });

    gruposGaleria.forEach(grupo => {

        const mostrar =
            filtro === "todas" ||
            grupo.dataset.categoria === filtro;

        grupo.classList.toggle(
            "categoria-oculta",
            !mostrar
        );

        if (mostrar) {
            quantidadeObras +=
                grupo.querySelectorAll("img").length;
        }
    });

    mensagemGaleria.hidden = quantidadeObras > 0;

    reiniciarPaginacaoGaleria();
}

filtrosGaleria.forEach(botao => {

    botao.setAttribute("role", "button");
    botao.setAttribute("tabindex", "0");

    botao.addEventListener("click", () => {
        filtrarGaleria(botao.dataset.filtro);
    });

    botao.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            botao.click();
        }
    });
});

/* ==================================================
   PAGINAÇÃO DO PORTFÓLIO
================================================== */

const paginacaoGaleria =
    document.getElementById("Galeria-Paginacao");

const contadorGaleria =
    document.getElementById("Galeria-Contador");

const barraGaleria =
    document.getElementById("Galeria-Progresso-Barra");

const botaoVerMais =
    document.getElementById("Galeria-VerMais");

const botaoVerMenos =
    document.getElementById("Galeria-VerMenos");

const botaoVerTodas =
    document.getElementById("Galeria-VerTodas");


/* Quantidade de obras por dispositivo */

function obterLimiteGaleria() {

    if (window.innerWidth <= 600) {
        return 4;
    }

    return 6;
}

let limiteGaleria = obterLimiteGaleria();

let quantidadeExibida = limiteGaleria;


/* Identificar as obras da categoria selecionada */

function obterObrasCategoria() {

    return Array.from(gruposGaleria)
        .filter(grupo =>
            filtroAtual === "todas" ||
            grupo.dataset.categoria === filtroAtual
        )
        .flatMap(grupo =>
            Array.from(grupo.children)
                .filter(obra => obra.querySelector("img"))
        );
}


/* Atualizar a quantidade de obras exibidas */

function atualizarPaginacaoGaleria() {

    const obras = obterObrasCategoria();
    const total = obras.length;

    const visiveis = Math.min(
        quantidadeExibida,
        total
    );

    gruposGaleria.forEach(grupo => {

        Array.from(grupo.children).forEach(obra => {

            obra.classList.remove("Obra-Oculta");

        });

    });

    obras.forEach((obra, indice) => {

        const ocultar = indice >= quantidadeExibida;

        obra.classList.toggle("Obra-Oculta", ocultar);

        if (ocultar) {

            obra.querySelectorAll("video")
                .forEach(video => video.pause());

        }

    });


    /* Atualizar contador */

    contadorGaleria.textContent =
        `${total - visiveis} obras para explorar`;

    contadorGaleria.hidden = visiveis >= total;

    botaoVerMenos.textContent = "Recolher obras ↑";


    /* Atualizar barra de progresso */

    barraGaleria.style.width = total > 0
        ? `${(visiveis / total) * 100}%`
        : "0%";


    /* Controlar os botões */

    paginacaoGaleria.hidden =
        total <= limiteGaleria;

    botaoVerMais.hidden =
        visiveis >= total;

    botaoVerTodas.hidden =
        visiveis >= total;

    botaoVerMenos.hidden =
        visiveis <= limiteGaleria;

}


/* Reiniciar ao trocar de categoria */

function reiniciarPaginacaoGaleria() {

    quantidadeExibida = limiteGaleria;

    atualizarPaginacaoGaleria();

}


/* Exibir mais obras */

botaoVerMais.addEventListener("click", () => {

    const obras = obterObrasCategoria();

    const primeiraNovaObra = obras[quantidadeExibida];

    quantidadeExibida += limiteGaleria;

    atualizarPaginacaoGaleria();

    if (primeiraNovaObra) {

        const imagem = primeiraNovaObra.querySelector("img");

        if (imagem && !imagem.hidden) {

            imagem.focus({ preventScroll: true });

        } else {

            primeiraNovaObra.setAttribute("tabindex", "-1");

            primeiraNovaObra.focus({ preventScroll: true });

        }

        primeiraNovaObra.scrollIntoView({

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "instant" : "smooth",

            block: "center"

        });

    }

});


/* Exibir todas as obras */

botaoVerTodas.addEventListener("click", () => {

    const obras = obterObrasCategoria();

    const primeiraNovaObra = obras[quantidadeExibida];

    quantidadeExibida = obras.length;

    atualizarPaginacaoGaleria();

    if (primeiraNovaObra) {

        const imagem = primeiraNovaObra.querySelector("img");

        if (imagem) {

            imagem.focus({ preventScroll: true });

        }

        primeiraNovaObra.scrollIntoView({

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "instant" : "smooth",

            block: "center"

        });

    }

});


/* Recolher as obras */

botaoVerMenos.addEventListener("click", () => {

    reiniciarPaginacaoGaleria();

    botaoVerMais.focus({ preventScroll: true });

    document.getElementById("Galeria").scrollIntoView({

        behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches ? "instant" : "smooth",

        block: "start"

    });

});


/* Ajustar conforme o tamanho da tela */

window.addEventListener("resize", () => {

    const novoLimite = obterLimiteGaleria();

    if (novoLimite !== limiteGaleria) {

        limiteGaleria = novoLimite;

        reiniciarPaginacaoGaleria();

    }

});


/* Inicializar portfólio */

filtrarGaleria("todas");

/* ==================================================
   04. MODAL DO PORTFÓLIO
================================================== */

const modalGaleria = document.getElementById("Modal-Galeria");
const modalImagem = document.getElementById("Modal-Imagem");
const modalTitulo = document.getElementById("Modal-Titulo");
const modalCategoria = document.getElementById("Modal-Categoria");
const modalContador = document.getElementById("Modal-Contador");

const modalFechar = document.getElementById("Modal-Fechar");
const modalAnterior = document.getElementById("Modal-Anterior");
const modalProximo = document.getElementById("Modal-Proximo");

let imagensVisiveis = [];
let indiceImagem = 0;

function obterImagensVisiveis() {

    return Array.from(
        document.querySelectorAll(
            "#Galeria-Menu [data-categoria] img"
        )
    ).filter(imagem => {

        const grupo = imagem.closest("[data-categoria]");

        return filtroAtual === "todas" ||
            grupo.dataset.categoria === filtroAtual;
    });
}

function atualizarModal() {

    const imagem = imagensVisiveis[indiceImagem];

    if (!imagem) return;

    const obra = imagem.parentElement;

    modalImagem.src = imagem.src;
    modalImagem.alt = imagem.alt;

    modalTitulo.textContent =
        obra.querySelector("figcaption")?.textContent ||
        imagem.alt;

    modalCategoria.textContent =
        obra.querySelector("p")?.textContent || "";

    modalContador.textContent =
        `${indiceImagem + 1} de ${imagensVisiveis.length}`;

    modalAnterior.hidden = imagensVisiveis.length <= 1;
    modalProximo.hidden = imagensVisiveis.length <= 1;
}

function abrirModal(imagem) {

    imagensVisiveis = obterImagensVisiveis();
    indiceImagem = imagensVisiveis.indexOf(imagem);

    if (indiceImagem === -1) return;

    atualizarModal();

    modalGaleria.showModal();

    document.body.classList.add("modal-aberto");
}

function fecharModal() {
    modalGaleria.close();
}

document.querySelectorAll(
    "#Galeria-Menu [data-categoria] img"
).forEach(imagem => {

    imagem.setAttribute("tabindex", "0");
    imagem.setAttribute("role", "button");

    imagem.addEventListener("click", () => {
        abrirModal(imagem);
    });

    imagem.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            abrirModal(imagem);
        }
    });
});

modalFechar.addEventListener("click", fecharModal);

modalGaleria.addEventListener("click", event => {

    if (event.target === modalGaleria) {
        fecharModal();
    }
});

modalGaleria.addEventListener("close", () => {
    document.body.classList.remove("modal-aberto");
});


/* ==================================================
   05. NAVEGAÇÃO ENTRE AS OBRAS
================================================== */

function proximaImagem() {

    if (!imagensVisiveis.length) return;

    indiceImagem =
        (indiceImagem + 1) % imagensVisiveis.length;

    atualizarModal();
}

function imagemAnterior() {

    if (!imagensVisiveis.length) return;

    indiceImagem =
        (indiceImagem - 1 + imagensVisiveis.length) %
        imagensVisiveis.length;

    atualizarModal();
}

modalProximo.addEventListener("click", proximaImagem);
modalAnterior.addEventListener("click", imagemAnterior);

document.addEventListener("keydown", event => {

    if (!modalGaleria.open) return;

    if (event.key === "Escape") {
        event.preventDefault();
        fecharModal();
    }

    if (event.key === "ArrowRight") {
        proximaImagem();
    }

    if (event.key === "ArrowLeft") {
        imagemAnterior();
    }
});


/* ==================================================
   06. DESCRIÇÃO DAS OBRAS
================================================== */

document.querySelectorAll(
    "#Galeria-Menu [data-descricao]"
).forEach(obra => {

    const descricao = document.createElement("p");

    descricao.className = "Galeria-Descricao";
    descricao.textContent = obra.dataset.descricao;

    obra.appendChild(descricao);
});


/* ==================================================
   10. MÁSCARA DO TELEFONE
================================================== */

const campoTelefone =
    document.getElementById("telefone");

campoTelefone.setAttribute("maxlength", "15");
campoTelefone.setAttribute("inputmode", "tel");

campoTelefone.addEventListener("input", () => {

    let numero = campoTelefone.value.replace(/\D/g, "");

    numero = numero.slice(0, 11);

    if (numero.length > 10) {

        numero = numero.replace(
            /^(\d{2})(\d{5})(\d{4})$/,
            "($1) $2-$3"
        );

    } else if (numero.length > 6) {

        numero = numero.replace(
            /^(\d{2})(\d{4})(\d{1,4})$/,
            "($1) $2-$3"
        );

    } else if (numero.length > 2) {

        numero = numero.replace(
            /^(\d{2})(\d+)/,
            "($1) $2"
        );

    } else if (numero.length > 0) {

        numero = "(" + numero;
    }

    campoTelefone.value = numero;

    campoTelefone.setCustomValidity("");
});


/* ==================================================
   11. VALIDAÇÃO DO FORMULÁRIO
================================================== */

const formularioEncomenda =
    document.getElementById("Encomenda-Forms");

const campoNome = document.getElementById("nome");
const campoIdeia = document.getElementById("ideia");

const botaoEnviar = formularioEncomenda.querySelector(
    'button[type="submit"]'
);

const mensagemFormulario = document.createElement("p");

mensagemFormulario.id = "Formulario-Mensagem";

mensagemFormulario.setAttribute("role", "status");
mensagemFormulario.setAttribute("aria-live", "polite");

formularioEncomenda.appendChild(mensagemFormulario);

[campoNome, campoIdeia, campoTelefone].forEach(campo => {

    campo.addEventListener("input", () => {

        campo.setCustomValidity("");

        mensagemFormulario.textContent = "";
    });
});

function validarFormulario() {

    campoNome.setCustomValidity("");
    campoIdeia.setCustomValidity("");
    campoTelefone.setCustomValidity("");

    const nome = campoNome.value.trim();
    const ideia = campoIdeia.value.trim();

    const telefone =
        campoTelefone.value.replace(/\D/g, "");

    if (nome.length < 2) {

        campoNome.setCustomValidity(
            "Informe um nome válido."
        );
    }

    if (ideia.length < 10) {

        campoIdeia.setCustomValidity(
            "Descreva sua ideia com pelo menos 10 caracteres."
        );
    }

    if (
        telefone.length > 0 &&
        telefone.length !== 10 &&
        telefone.length !== 11
    ) {

        campoTelefone.setCustomValidity(
            "Informe um telefone válido com DDD."
        );
    }

    return formularioEncomenda.reportValidity();
}

/* ==================================================
   12. ENVIO DEMONSTRATIVO DO FORMULÁRIO
================================================== */

const modalSucesso =
    document.getElementById("Orcamento-Sucesso");

const fecharSucesso =
    document.getElementById("Sucesso-Fechar");


formularioEncomenda.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        // Validar todos os campos
        if (!validarFormulario()) return;

        // Limpar mensagens anteriores
        mensagemFormulario.textContent = "";
        mensagemFormulario.className = "";

        // Abrir confirmação demonstrativa
        modalSucesso.showModal();

    }
);


// Fechar a janela de confirmação

fecharSucesso.addEventListener("click", () => {

    modalSucesso.close();

});


/* ==================================================
   13. BOTÃO VOLTAR AO TOPO
================================================== */

const botaoTopo =
    document.getElementById("Voltar-Topo");

function atualizarBotaoTopo() {

    botaoTopo.classList.toggle(
        "visivel",
        window.scrollY > 500
    );
}

window.addEventListener(
    "scroll",
    atualizarBotaoTopo,
    { passive: true }
);

botaoTopo.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches ? "instant" : "smooth"
    });
});

atualizarBotaoTopo();


/* ==================================================
   14. SEÇÃO ATIVA NO MENU
================================================== */

const secoesSite = document.querySelectorAll(
    "main section[id], footer#Contato"
);

const linksCabecalho = document.querySelectorAll(
    "#Menu a"
);

function atualizarMenuAtivo() {

    let secaoAtual = "Inicio";

    const alturaCabecalho =
        document.getElementById("Cabecalho").offsetHeight;

    secoesSite.forEach(secao => {

        if (
            secao.getBoundingClientRect().top <=
            alturaCabecalho + 100
        ) {

            secaoAtual = secao.id;
        }
    });

    if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
    ) {

        secaoAtual = "Contato";
    }

    linksCabecalho.forEach(link => {

        const ativo =
            link.getAttribute("href") === "#" + secaoAtual &&
            !link.closest("#Menu-Botoes-Encomenda");

        link.classList.toggle("secao-ativa", ativo);

        if (ativo) {

            link.setAttribute("aria-current", "location");

        } else {

            link.removeAttribute("aria-current");
        }
    });
}

window.addEventListener(
    "scroll",
    atualizarMenuAtivo,
    { passive: true }
);

atualizarMenuAtivo();


/* ==================================================
   15. ANIMAÇÕES AO ROLAR A PÁGINA
================================================== */

const elementosAnimados = document.querySelectorAll(

    "#Sobre-Imagem, " +
    "#Sobre-Textos, " +
    "#Galeria > article:first-child, " +
    "#Galeria-Menu [data-categoria] > div, " +
    ".Encomenda-Etapa, " +
    "#Encomenda-Formulario"

);

const reduzirMovimento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (
    !reduzirMovimento &&
    "IntersectionObserver" in window
) {

    const observadorAnimacao = new IntersectionObserver(

        entradas => {

            entradas.forEach(entrada => {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add("revelado");

                    observadorAnimacao.unobserve(
                        entrada.target
                    );
                }
            });
        },

        {
            threshold: 0.08
        }
    );

    elementosAnimados.forEach(elemento => {

        elemento.classList.add("animar-entrada");

        observadorAnimacao.observe(elemento);
    });
}


/* ==================================================
   16. CARREGAMENTO OTIMIZADO DAS IMAGENS
================================================== */

document.querySelectorAll(
    "#Galeria-Menu img"
).forEach(imagem => {

    imagem.loading = "lazy";
    imagem.decoding = "async";
});


/* ==================================================
   17. HERO — GALERIA INFINITA
================================================== */

document.querySelectorAll(".Hero-Trilha")
    .forEach(trilha => {

        const fotografias = Array.from(trilha.children);

        fotografias.forEach(fotografia => {

            const copia = fotografia.cloneNode(true);

            copia.setAttribute("aria-hidden", "true");
            copia.setAttribute("tabindex", "-1");

            const imagem = copia.querySelector("img");

            if (imagem) {
                imagem.alt = "";
            }

            trilha.appendChild(copia);
        });
    });


/* ==================================================
   18. HERO — DIRECIONAMENTO PARA O PORTFÓLIO
================================================== */

document.querySelectorAll(".Hero-Polaroid")
    .forEach(foto => {

        foto.addEventListener("click", () => {

            const categoria = foto.dataset.heroFiltro;

            const filtro = document.querySelector(
                `#Galeria-Menu [data-filtro="${categoria}"]`
            );

            if (filtro) {
                filtro.click();
            }
        });
    });


/* ==================================================
   19. HERO — PAUSAR E CONTINUAR ANIMAÇÕES
================================================== */

const botaoHeroPausar =
    document.getElementById("Hero-Pausar");

const heroAnimado =
    document.getElementById("Inicio-Imagem");

if (botaoHeroPausar && heroAnimado) {

    botaoHeroPausar.addEventListener("click", () => {

        const pausado =
            heroAnimado.classList.toggle("Hero-Pausado");

        botaoHeroPausar.innerHTML = pausado
            ? '<i class="bi bi-play-fill" aria-hidden="true"></i>'
            : '<i class="bi bi-pause-fill" aria-hidden="true"></i>';

        botaoHeroPausar.setAttribute(
            "aria-label",
            pausado
                ? "Continuar animação"
                : "Pausar animação"
        );
    });
}

/* ==================================================
   CARROSSEL DE IMAGENS E VÍDEOS DAS OBRAS
================================================== */

(() => {

    const obrasComCarrossel = new Map();

    const modalVideo = document.createElement("video");

modalVideo.id = "Modal-Video";
modalVideo.controls = false;
modalVideo.autoplay = true;
modalVideo.loop = true;
modalVideo.muted = true;
modalVideo.defaultMuted = true;
modalVideo.preload = "metadata";
modalVideo.playsInline = true;
modalVideo.hidden = true;

    modalImagem.after(modalVideo);

    const miniaturas = document.createElement("div");

    miniaturas.className = "Modal-Miniaturas";
    miniaturas.hidden = true;

    modalVideo.after(miniaturas);

    let descricaoModal =
        document.getElementById("Modal-Descricao");

    if (!descricaoModal) {

        descricaoModal = document.createElement("p");
        descricaoModal.id = "Modal-Descricao";

        modalCategoria.after(descricaoModal);
    }

    function ehVideo(caminho) {

        return /\.(mp4|webm|ogg)$/i.test(caminho);
    }

    function pararVideo(video) {

        video.pause();
        video.removeAttribute("src");
        video.load();
    }

    /* Criar os carrosséis dos cards */

    document.querySelectorAll(
        "#Galeria-Menu [data-midias]"
    ).forEach(obra => {

        const imagem = obra.querySelector("img");

        if (!imagem) return;

        const midias = [...new Set(
            obra.dataset.midias
                .split(",")
                .map(item => item.trim())
                .filter(Boolean)
        )];

        if (midias.length < 2) return;

        const textoAlternativo = imagem.alt;

        let indice = 0;

        const carrossel = document.createElement("div");

        carrossel.className = "Carrossel-Obra";

        imagem.before(carrossel);
        carrossel.appendChild(imagem);

        const video = document.createElement("video");

video.controls = false;
video.autoplay = true;
video.loop = true;
video.muted = true;
video.defaultMuted = true;
video.preload = "none";
video.playsInline = true;
video.hidden = true;

        carrossel.appendChild(video);

        /* Botões das setas */

        const anterior = document.createElement("button");

        anterior.type = "button";
        anterior.className =
            "Carrossel-Seta Carrossel-Anterior";

        anterior.innerHTML = "&#8249;";
        anterior.setAttribute("aria-label", "Mídia anterior");

        const proximo = document.createElement("button");

        proximo.type = "button";
        proximo.className =
            "Carrossel-Seta Carrossel-Proximo";

        proximo.innerHTML = "&#8250;";
        proximo.setAttribute("aria-label", "Próxima mídia");

        carrossel.append(anterior, proximo);

        /* Indicadores */

        const indicadores = document.createElement("div");

        indicadores.className = "Carrossel-Indicadores";

        const botoes = midias.map((midia, posicao) => {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "Carrossel-Indicador";

            botao.setAttribute(
                "aria-label",
                `Exibir mídia ${posicao + 1}`
            );

            botao.addEventListener("click", () => {
                mostrarMidia(posicao);
            });

            indicadores.appendChild(botao);

            return botao;
        });

        carrossel.appendChild(indicadores);

        function mostrarMidia(posicao) {

            indice =
                (posicao + midias.length) % midias.length;

            const caminho = midias[indice];

            pararVideo(video);

            if (ehVideo(caminho)) {

                imagem.hidden = true;
                video.hidden = false;
                video.src = caminho;

            } else {

                video.hidden = true;
                imagem.hidden = false;
                imagem.src = caminho;
                imagem.alt = textoAlternativo;
            }

            botoes.forEach((botao, i) => {

                botao.classList.toggle(
                    "ativo", i === indice
                );

                botao.setAttribute(
                    "aria-pressed", i === indice
                );
            });
        }

        anterior.addEventListener("click", () => {
            mostrarMidia(indice - 1);
        });

        proximo.addEventListener("click", () => {
            mostrarMidia(indice + 1);
        });

        /* Deslizar no celular */

        let toqueInicial = null;

        carrossel.addEventListener("touchstart", event => {

            if (event.target !== imagem) return;

            toqueInicial = event.changedTouches[0].clientX;

        }, { passive: true });

        carrossel.addEventListener("touchend", event => {

            if (toqueInicial === null) return;

            const distancia =
                toqueInicial - event.changedTouches[0].clientX;

            toqueInicial = null;

            if (Math.abs(distancia) > 50) {

                mostrarMidia(
                    indice + (distancia > 0 ? 1 : -1)
                );
            }

        }, { passive: true });

        obrasComCarrossel.set(imagem, {

            obra,
            midias,
            video,

            obterIndice: () => indice
        });

        mostrarMidia(0);
    });

    /* Pausar vídeos ao trocar a categoria */

    filtrosGaleria.forEach(filtro => {

        filtro.addEventListener("click", () => {

            obrasComCarrossel.forEach(item => {
                item.video.pause();
            });
        });
    });

    /* Atualizar o modal sem perder as funções anteriores */

    const atualizarModalOriginal = atualizarModal;

    atualizarModal = function () {

        atualizarModalOriginal();

        const imagem = imagensVisiveis[indiceImagem];

        if (!imagem) return;

        const dados = obrasComCarrossel.get(imagem);

        const obra = dados
            ? dados.obra
            : imagem.parentElement;

        pararVideo(modalVideo);

        modalVideo.hidden = true;
        modalImagem.hidden = false;

        miniaturas.innerHTML = "";
        miniaturas.hidden = true;

        modalTitulo.textContent =
            obra.querySelector("figcaption")?.textContent ||
            imagem.alt;

        modalCategoria.textContent =
            obra.querySelector("p")?.textContent || "";

        descricaoModal.textContent =
            obra.dataset.descricao || "";

        descricaoModal.hidden =
            !descricaoModal.textContent.trim();

        if (!dados) return;

        dados.video.pause();

        miniaturas.hidden = false;

        const botoesMiniaturas = [];

        function mostrarMidiaModal(posicao) {

            const caminho = dados.midias[posicao];

            pararVideo(modalVideo);

            if (ehVideo(caminho)) {

                modalImagem.hidden = true;
                modalVideo.hidden = false;
                modalVideo.src = caminho;

            } else {

                modalVideo.hidden = true;
                modalImagem.hidden = false;
                modalImagem.src = caminho;
                modalImagem.alt = imagem.alt;
            }

            botoesMiniaturas.forEach((botao, i) => {

                botao.classList.toggle(
                    "ativo", i === posicao
                );

                botao.setAttribute(
                    "aria-pressed", i === posicao
                );
            });
        }

        dados.midias.forEach((midia, posicao) => {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "Modal-Miniatura";

            botao.setAttribute(
                "aria-label",
                `Visualizar mídia ${posicao + 1}`
            );

            if (ehVideo(midia)) {

                const previaVideo = document.createElement("video");

                previaVideo.src = midia + "#t=0.5";
                previaVideo.preload = "metadata";
                previaVideo.muted = true;
                previaVideo.playsInline = true;
                previaVideo.controls = false;

                const iconePlay = document.createElement("i");

                iconePlay.className = "bi bi-play-circle-fill";
                iconePlay.setAttribute("aria-hidden", "true");

                botao.appendChild(previaVideo);
                botao.appendChild(iconePlay);

            } else {

                const foto = document.createElement("img");

                foto.src = midia;
                foto.alt = "";
                foto.loading = "lazy";

                botao.appendChild(foto);
            }

            botao.addEventListener("click", () => {

                mostrarMidiaModal(posicao);
            });

            botoesMiniaturas.push(botao);
            miniaturas.appendChild(botao);
        });

        mostrarMidiaModal(dados.obterIndice());
    };

    modalGaleria.addEventListener("close", () => {

        pararVideo(modalVideo);

        modalVideo.hidden = true;
        modalImagem.hidden = false;
    });

})();

/* ==================================================
   CARROSSEL AUTOMÁTICO - SOBRE A ARTISTA
================================================== */

(() => {

    const trilha = document.getElementById("Sobre-Trilha");

    const botaoPausar = document.getElementById(
        "Sobre-Pausar"
    );

    if (!trilha || !botaoPausar) return;

    const fotos = Array.from(
        trilha.querySelectorAll("img")
    );

    if (fotos.length < 2) return;

    const totalFotos = fotos.length;

    let fotoAtual = 0;
    let pausado = false;
    let deslizando = false;
    let temporizador;
    let temporizadorTransicao;

    const movimentoReduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    /* ==================================================
       DUPLICAR A PRIMEIRA FOTOGRAFIA
    ================================================== */

    const primeiraFoto = fotos[0].cloneNode(true);

    primeiraFoto.alt = "";

    primeiraFoto.setAttribute(
        "aria-hidden",
        "true"
    );

    trilha.appendChild(primeiraFoto);

    /* ==================================================
       PREFERÊNCIAS DE ACESSIBILIDADE
    ================================================== */

    function movimentoBloqueado() {

        return document.body.classList.contains(
            "sem-animacoes"
        ) ||

        document.body.classList.contains(
            "modo-simplificado"
        ) ||

        movimentoReduzido.matches;

    }

    /* ==================================================
       ATUALIZAR FOTOGRAFIAS
    ================================================== */

    function atualizarFotos() {

        fotos.forEach((foto, indice) => {

            foto.setAttribute(
                "aria-hidden",
                String(indice !== fotoAtual)
            );

        });

    }

    /* ==================================================
       REPOSICIONAR SEM ANIMAÇÃO
    ================================================== */

    function reposicionar() {

        trilha.style.transition = "none";

        trilha.style.transform =
            `translateX(-${fotoAtual * 100}%)`;

        void trilha.offsetWidth;

        trilha.style.transition = "";

    }

    /* ==================================================
       FINALIZAR TRANSIÇÃO
    ================================================== */

    function finalizarTransicao() {

        clearTimeout(temporizadorTransicao);

        if (fotoAtual === totalFotos) {

            fotoAtual = 0;

            reposicionar();

        }

        deslizando = false;

        atualizarFotos();

    }

    /* ==================================================
       AVANÇAR FOTOGRAFIA
    ================================================== */

    function proximaFoto() {

        if (
            pausado ||
            movimentoBloqueado() ||
            deslizando ||
            document.hidden
        ) return;

        deslizando = true;

        fotoAtual++;

        trilha.style.transform =
            `translateX(-${fotoAtual * 100}%)`;

        // Segurança caso a transição seja interrompida

        temporizadorTransicao = setTimeout(
            finalizarTransicao,
            1100
        );

    }

    /* ==================================================
       REINICIAR O CICLO
    ================================================== */

    trilha.addEventListener("transitionend", evento => {

        if (
            evento.target !== trilha ||
            evento.propertyName !== "transform"
        ) return;

        finalizarTransicao();

    });

    /* ==================================================
       ATUALIZAR BOTÃO DE PAUSA
    ================================================== */

    function atualizarBotao() {

        const bloqueado = movimentoBloqueado();

        const parado = pausado || bloqueado;

        botaoPausar.innerHTML = parado

            ? '<i class="bi bi-play-fill" aria-hidden="true"></i>'

            : '<i class="bi bi-pause-fill" aria-hidden="true"></i>';

        botaoPausar.disabled = bloqueado;

        const descricao = bloqueado

            ? "Animação desativada pela acessibilidade"

            : pausado

                ? "Reproduzir carrossel de fotografias"

                : "Pausar carrossel de fotografias";

        botaoPausar.setAttribute(
            "aria-label",
            descricao
        );

        botaoPausar.title = descricao;

    }

    /* ==================================================
       CONTROLAR REPRODUÇÃO
    ================================================== */

    function controlarCarrossel() {

        clearInterval(temporizador);

        if (movimentoBloqueado()) {

            clearTimeout(temporizadorTransicao);

            if (fotoAtual >= totalFotos) {

                fotoAtual = 0;

            }

            reposicionar();

            deslizando = false;

            atualizarFotos();

        }

        if (
            !pausado &&
            !movimentoBloqueado() &&
            !document.hidden
        ) {

            temporizador = setInterval(
                proximaFoto,
                4500
            );

        }

        atualizarBotao();

    }

    /* ==================================================
       BOTÃO DE REPRODUÇÃO E PAUSA
    ================================================== */

    botaoPausar.addEventListener("click", () => {

        pausado = !pausado;

        controlarCarrossel();

    });

    /* ==================================================
       OBSERVAR ACESSIBILIDADE
    ================================================== */

    const observador = new MutationObserver(() => {

        controlarCarrossel();

    });

    observador.observe(document.body, {

        attributes: true,

        attributeFilter: ["class"]

    });

    movimentoReduzido.addEventListener(
        "change",
        controlarCarrossel
    );

    /* Pausar quando a aba estiver oculta */

    document.addEventListener(
        "visibilitychange",
        controlarCarrossel
    );

    /* ==================================================
       INICIALIZAÇÃO
    ================================================== */

    atualizarFotos();

    controlarCarrossel();

})();
/* ==================================================
   RESPONSIVIDADE — FUNCIONALIDADES MOBILE
================================================== */

(() => {

    "use strict";

    const telaMobile = window.matchMedia(
        "(max-width: 600px)"
    );


    /* ==================================================
       01. PORTFÓLIO — LER MAIS
    ================================================== */

    const obras = document.querySelectorAll(
        "#Galeria-Menu [data-descricao]"
    );

    obras.forEach(obra => {

        const imagem = obra.querySelector("img");

        if (!imagem) return;

        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "Galeria-LerMais";
        botao.textContent = "Ler mais →";

        const titulo =
            obra.querySelector("figcaption")?.textContent ||
            imagem.alt;

        botao.setAttribute(
            "aria-label",
            `Ver detalhes da obra ${titulo}`
        );

        botao.addEventListener("click", () => {

            abrirModal(imagem);

        });

        obra.appendChild(botao);

    });


    /* ==================================================
       02. SOBRE — LER MAIS
    ================================================== */

    const biografia = document.getElementById(
        "Sobre-Biografia"
    );

    let biografiaExpandida = false;

    if (biografia) {

        const paragrafos = Array.from(
            biografia.querySelectorAll("p")
        );

        const botaoSobre = document.createElement(
            "button"
        );

        botaoSobre.type = "button";
        botaoSobre.id = "Sobre-LerMais";

        botaoSobre.setAttribute(
            "aria-controls",
            "Sobre-Biografia"
        );

        biografia.after(botaoSobre);


        function atualizarBiografia() {

            const mobile = telaMobile.matches;

            paragrafos.forEach((paragrafo, indice) => {

                paragrafo.hidden =
                    mobile &&
                    !biografiaExpandida &&
                    indice >= 2;

            });

            botaoSobre.hidden =
                !mobile || paragrafos.length <= 2;

            botaoSobre.textContent = biografiaExpandida
                ? "Ler menos ↑"
                : "Ler mais ↓";

            botaoSobre.setAttribute(
                "aria-expanded",
                String(!mobile || biografiaExpandida)
            );

        }


        botaoSobre.addEventListener("click", () => {

            biografiaExpandida = !biografiaExpandida;

            atualizarBiografia();

        });


        telaMobile.addEventListener(
            "change",
            atualizarBiografia
        );

        atualizarBiografia();

    }


    /* ==================================================
       03. PAGINAÇÃO DOS FEEDBACKS
    ================================================== */

    const containerFeedbacks = document.getElementById(
        "Feedbacks-Cards"
    );

    if (containerFeedbacks) {

        const cards = Array.from(
            containerFeedbacks.querySelectorAll(
                ".Feedback-Card"
            )
        );

        const quantidadeInicial = 2;

        let feedbacksExpandidos = false;


        /* Criar área de paginação */

        const paginacao = document.createElement("div");

        paginacao.id = "Feedbacks-Paginacao";


        /* Quantidade restante */

        const restantes = document.createElement("p");

        restantes.id = "Feedbacks-Restantes";

        restantes.setAttribute(
            "aria-live",
            "polite"
        );


        /* Botão mostrar mais */

        const botaoFeedbacks = document.createElement(
            "button"
        );

        botaoFeedbacks.type = "button";
        botaoFeedbacks.id = "Feedbacks-VerMais";

        botaoFeedbacks.setAttribute(
            "aria-controls",
            "Feedbacks-Cards"
        );


        /* Inserir elementos na página */

        paginacao.append(
            restantes,
            botaoFeedbacks
        );

        containerFeedbacks.after(paginacao);


        /* Atualizar feedbacks */

        function atualizarFeedbacks() {

            const mobile = telaMobile.matches;

            const total = cards.length;

            const quantidadeVisivel =
                !mobile || feedbacksExpandidos
                    ? total
                    : quantidadeInicial;

            cards.forEach((card, indice) => {

                card.hidden =
                    indice >= quantidadeVisivel;

            });

            const quantidadeRestante = Math.max(
                0,
                total - quantidadeVisivel
            );

            paginacao.hidden =
                !mobile || total <= quantidadeInicial;

            restantes.hidden =
                quantidadeRestante === 0;

            restantes.textContent =
                quantidadeRestante === 1
                    ? "Mais 1 feedback disponível"
                    : `Mais ${quantidadeRestante} feedbacks disponíveis`;

            botaoFeedbacks.textContent =
                feedbacksExpandidos
                    ? "Mostrar menos feedbacks ↑"
                    : "Mostrar mais feedbacks ↓";

            botaoFeedbacks.setAttribute(
                "aria-expanded",
                String(!mobile || feedbacksExpandidos)
            );

        }


        /* Expandir ou recolher */

        botaoFeedbacks.addEventListener("click", () => {

            feedbacksExpandidos = !feedbacksExpandidos;

            atualizarFeedbacks();

            if (!feedbacksExpandidos) {

                const semAnimacoes =
                    document.body.classList.contains(
                        "sem-animacoes"
                    ) ||
                    document.body.classList.contains(
                        "modo-simplificado"
                    ) ||
                    window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches;

                document.getElementById(
                    "Feedbacks"
                ).scrollIntoView({

                    behavior: semAnimacoes
                        ? "instant"
                        : "smooth",

                    block: "start"

                });

            }

        });


        telaMobile.addEventListener(
            "change",
            atualizarFeedbacks
        );

        atualizarFeedbacks();

    }

})();