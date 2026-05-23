const aprendizados = [
    {
        tema: 'javascript',
        pergunta: 'O que é JavaScript e para que serve?',
        resposta: 'JavaScript é uma linguagem de programação usada para tornar páginas web interativas, manipular o DOM, fazer requisições HTTP e criar aplicações completas no navegador.',
        entendimento: 'Entendi que o JS é o que dá vida às páginas web, permitindo reagir a cliques, atualizar conteúdo sem recarregar e muito mais.',
    },
    {
        tema: 'python',
        pergunta: 'Por que Python é tão popular?',
        resposta: 'Python é uma linguagem simples e versátil, usada em automação, desenvolvimento web, inteligência artificial e análise de dados.',
        entendimento: 'Entendi que Python se tornou popular por possuir sintaxe fácil e permitir criar muitas soluções rapidamente.',
    },
    {
        tema: 'java',
        pergunta: 'Por que Java é tão usado no backend?',
        resposta: 'Java é muito usado no backend por ser uma linguagem robusta, segura, orientada a objetos e altamente utilizada em sistemas corporativos.',
        entendimento: 'Entendi que Java é muito forte em aplicações grandes e sistemas empresariais por causa da sua estabilidade.',
    },
    {
        tema: 'nodejs',
        pergunta: 'O que é Node.js?',
        resposta: 'Node.js é um ambiente que permite executar JavaScript no servidor, possibilitando criar APIs, aplicações backend e sistemas em tempo real.',
        entendimento: 'Entendi que o Node.js leva o JavaScript para o backend, permitindo usar a mesma linguagem no frontend e no servidor.',
    },
    {
        tema: 'aws',
        pergunta: 'O que é AWS e para que serve?',
        resposta: 'AWS é uma plataforma de computação em nuvem da Amazon que oferece serviços como hospedagem, banco de dados, armazenamento e escalabilidade.',
        entendimento: 'Entendi que a AWS permite criar aplicações escaláveis sem precisar manter infraestrutura física própria.',
    },
    {
        tema: 'docker',
        pergunta: 'O que é Docker?',
        resposta: 'Docker é uma plataforma que permite criar e executar aplicações em containers isolados, garantindo que funcionem da mesma forma em qualquer ambiente.',
        entendimento: 'Entendi que o Docker empacota a aplicação com todas as dependências para evitar problemas de compatibilidade entre máquinas.',
    },
    {
        tema: 'kubernetes',
        pergunta: 'Para que serve o Kubernetes?',
        resposta: 'Kubernetes é uma ferramenta de orquestração de containers que automatiza deploy, escalabilidade e gerenciamento de aplicações.',
        entendimento: 'Entendi que o Kubernetes organiza vários containers Docker e mantém aplicações funcionando de forma escalável.',
    }
];

function renderizarAprendizados(lista) {
    const listaEl = document.getElementById('lista-aprendizados');
    const contadorEl = document.getElementById('contador-aprendizados');

    if (!listaEl || !contadorEl) return;

    listaEl.innerHTML = '';

    if (lista.length === 0) {
        listaEl.innerHTML = '<div class="sem-resultados">Nenhum aprendizado encontrado para este tema.</div>';
        contadorEl.textContent = '0 aprendizados';
        return;
    }

    lista.forEach((item, index) => {
        listaEl.innerHTML += `
      <article class="aprendizado tilt-card reveal" data-index="${index + 1}" style="animation-delay:${index * 0.07}s">
        <span class="aprendizado-tema">${item.tema}</span>
        <h3>${item.pergunta}</h3>
        <p class="aprendizado-label">Resposta</p>
        <p>${item.resposta}</p>
        <p><strong>O que entendi:</strong> ${item.entendimento}</p>
      </article>
    `;
    });

    contadorEl.textContent = `${lista.length} aprendizado${lista.length !== 1 ? 's' : ''}`;
}

function filtrarAprendizados(tema) {
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tema === tema);
    });

    if (tema === 'todos') {
        renderizarAprendizados(aprendizados);
        return;
    }

    const filtrados = aprendizados.filter(item => item.tema === tema);
    renderizarAprendizados(filtrados);
}

// função que faltava — adiciona novo card ao array e re-renderiza
function adicionarAprendizado(event) {
    event.preventDefault(); // impede o form de navegar para outra página

    const tema = document.getElementById('tema').value;
    const pergunta = document.getElementById('pergunta').value.trim();
    const resposta = document.getElementById('resposta').value.trim();
    const entendimento = document.getElementById('entendimento').value.trim();

    // validação básica
    if (!tema || !pergunta || !resposta || !entendimento) {
        alert('Preencha todos os campos antes de adicionar.');
        return false;
    }
    const novoAprendizado = {
        tema: tema,
        pergunta: pergunta,
        resposta: resposta,
        entendimento: entendimento
    }
    // adiciona no array
    aprendizados.push(novoAprendizado);

    // re-renderiza mostrando todos
    renderizarAprendizados(aprendizados);

    // volta o filtro para "Todos"
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tema === 'todos');
    });

    // limpa o form
    event.target.reset();
}

function mostrarOcultarAprendizados() {
    const listaAprendizados = document.getElementById('lista-aprendizados');
    const botaoAprendizados = document.getElementById('botao-aprendizados');

    listaAprendizados.classList.toggle('oculto');

    if (listaAprendizados.classList.contains('oculto')) {
        botaoAprendizados.textContent = 'Mostrar Aprendizados';
    } else {
        botaoAprendizados.textContent = 'Ocultar Aprendizados';
    }
}

renderizarAprendizados(aprendizados);