// JavaScript puro ES6+: lee el formulario, compara respuestas y muestra la nota.
const formulario = document.querySelector('#formularioQuiz');
const resultado = document.querySelector('#resultado');

// Este archivo solo actúa en evaluacion.html; las otras páginas no tienen formulario.
if (formulario && resultado) {
  const preguntas = [
    { nombre: 'q1', correcta: 'vietnam', respuesta: 'Vietnam' },
    { nombre: 'q2', correcta: 'asia', respuesta: 'Asia' },
    { nombre: 'q3', correcta: 'hoan-kiem', respuesta: 'Lago Hoàn Kiếm' },
    { nombre: 'q4', correcta: 'dong', respuesta: 'Dong vietnamita' },
    { nombre: 'q5', correcta: 'literatura', respuesta: 'Templo de la Literatura' }
  ];

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault(); // Evita recargar la página.

    const datos = new FormData(formulario); // Lee los radio seleccionados.
    let puntaje = 0;
    const lista = document.createElement('ul');
    const grupos = formulario.querySelectorAll('fieldset');

    preguntas.forEach((pregunta, indice) => {
      const acertada = datos.get(pregunta.nombre) === pregunta.correcta;
      if (acertada) puntaje += 1;

      // La clase indica visualmente si cada respuesta fue correcta.
      grupos[indice].classList.toggle('acierto', acertada);
      grupos[indice].classList.toggle('fallo', !acertada);

      const detalle = document.createElement('li');
      detalle.textContent = acertada
        ? `Pregunta ${indice + 1}: correcta.`
        : `Pregunta ${indice + 1}: incorrecta. La respuesta es ${pregunta.respuesta}.`;
      lista.appendChild(detalle);
    });

    const titulo = document.createElement('h2');
    titulo.textContent = `Resultado: ${puntaje} de 5 (${puntaje * 20} %).`;

    resultado.hidden = false;
    resultado.replaceChildren(titulo, lista); // Actualiza el DOM sin innerHTML.
    resultado.focus(); // Lleva el foco al resultado para facilitar su lectura.
  });

  formulario.addEventListener('reset', () => {
    formulario.querySelectorAll('fieldset').forEach((grupo) => {
      grupo.classList.remove('acierto', 'fallo');
    });
    resultado.replaceChildren();
    resultado.hidden = true;
  });
}
