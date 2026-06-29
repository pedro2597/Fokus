const html = document.querySelector('html');
const titulo = document.querySelector('.app__title');
const imagem = document.querySelector('.app__image');
const botoes = document.querySelectorAll('.app__card-button');
const focoBotao = document.querySelector('.app__card-button--foco');
const curtoBotao = document.querySelector('.app__card-button--curto');
const longoBotao = document.querySelector('.app__card-button--longo');
const comecarBotao = document.querySelector('#start-pause');
const botaoTexto = document.querySelector('#start-pause span');
const simbolo = document.querySelector('.app__card-primary-butto-icon');
const displayTempo = document.querySelector('#timer');
const musicaInput = document.querySelector('#alternar-musica');

const musica = new Audio('/sons/luna-rise-part-one.mp3');
const somInicio = new Audio('/sons/play.wav');
const somPausa = new Audio('/sons/pause.mp3');
const somTermino = new Audio('/sons/beep.mp3');
musica.loop = true;

let tempo = 1500;
let intervalo = null
const duracaoFoco = 1500; 
const duracaoCurto = 300; 
const duracaoLongo = 900; 

focoBotao.addEventListener('click', () => {
    tempo = duracaoFoco;
    terminar();
    alterarContexto('foco');
    focoBotao.classList.add('active');
})

curtoBotao.addEventListener('click', () => {
    tempo = duracaoCurto;
    terminar();
    alterarContexto('descanso-curto');
    curtoBotao.classList.add('active');
})

longoBotao.addEventListener('click', () => {
    tempo = duracaoLongo;
    terminar();
    alterarContexto('descanso-longo');
    longoBotao.classList.add('active');
})

musicaInput.addEventListener('change', () => {
    if (musica.paused) {
        musica.play();
    } else {
        musica.pause();
    }
})

function alterarContexto(contexto) {
    mostrarCronometro();
    html.setAttribute('data-contexto', contexto);
    imagem.setAttribute('src', `/imagens/${contexto}.png`);
    switch (contexto) {
        case 'foco':
            titulo.innerHTML = `Otimize sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>`
            break;
        case 'descanso-curto':
            titulo.innerHTML = `Que tal dar uma respirada?<br>
                <strong class="app__title-strong">Faça uma pausa curta!</strong>`
            break;
        case 'descanso-longo':
            titulo.innerHTML = `Hora de voltar à superfície.<br>
                <strong class="app__title-strong">Faça uma pausa longa.</strong>`
            break;
        default:
            break;
    }
    botoes.forEach(function(contexto) {
        contexto.classList.remove('active');
    })
}

mostrarCronometro();

comecarBotao.addEventListener('click', () => {
    comecar();
})

function comecar() {
    if(intervalo) {
        somPausa.play();
        botaoTexto.textContent = 'Começar';
        simbolo.setAttribute('src', '/imagens/play_arrow.png');
        terminar();
        return 0;
    }
    somInicio.play();
    botaoTexto.textContent = 'Pausar';
    simbolo.setAttribute('src', '/imagens/pause.png');
    intervalo = setInterval(contagemRegressiva, 1000);
}

function terminar() {
    clearInterval(intervalo);
    intervalo = null;
}

const contagemRegressiva = () => {
    if(tempo <= 0) {
        somTermino.play();
        botaoTexto.textContent = 'Começar';
        simbolo.setAttribute('src', '/imagens/play_arrow.png');
        const focoAtivo = html.getAttribute('data-contexto') == 'foco'
        if(focoAtivo) {
            const evento = new CustomEvent('FocoFinalizado')
            document.dispatchEvent(evento)
        }
        terminar();
        return 0;
    }
    tempo -= 1;
    mostrarCronometro();
}

function mostrarCronometro() {
    const cronometrar = new Date(tempo * 1000);
    const tempoFormatado = cronometrar.toLocaleTimeString('pt-Br', {minute: '2-digit', second: '2-digit'});
    displayTempo.innerHTML = `${tempoFormatado}`;
}


