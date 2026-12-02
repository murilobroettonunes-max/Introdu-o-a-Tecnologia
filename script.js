// Abrir e fechar o menu "Outras ações"
const btnAcoes = document.getElementById('btn-acoes');
const menuAcoes = document.getElementById('menu-acoes');

btnAcoes.addEventListener('click', () => {
    const estaVisivel = menuAcoes.style.display === 'block';
    menuAcoes.style.display = estaVisivel ? 'none' : 'block';
});

// Expandir e recolher cada aula ao clicar
const aulas = document.querySelectorAll('.aula-cabecalho');

aulas.forEach(aula => {
    aula.addEventListener('click', (evento) => {
        // Evita abrir o acordeão se clicar direto no botão roxo "Ver aula"
        if (evento.target.classList.contains('btn-roxo')) {
            alert('Abrindo o vídeo da aula!');
            return;
        }

        const conteudo = aula.nextElementSibling;
        const estaAberto = conteudo.style.display === 'block';
        conteudo.style.display = estaAberto ? 'none' : 'block';
    });
});