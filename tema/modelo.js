/* Temas que abrem no modelo de cards (o conteúdo continua em /tema/<id>/dados.js). Para passar mais um tema para o modelo, basta pôr o número dele aqui. */
window.CARTAS=[39];
if(window.CARTAS.includes(parseInt(new URLSearchParams(location.search).get('t'),10)))document.documentElement.classList.add('cartas');
