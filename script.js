// Navegación entre paneles
(function(){
  const navButtons = document.querySelectorAll('[data-target]');
  const panels = document.querySelectorAll('.panel');
  function show(id){
    panels.forEach(p => p.classList.toggle('active', p.id === id));
    // mover foco al contenido
    const main = document.getElementById('contenido');
    main.focus({preventScroll:true});
    // guardar última vista
    localStorage.setItem('nom025:last', id);
  }
  navButtons.forEach(btn => {
    btn.addEventListener('click', () => show(btn.dataset.target));
  });
  // Restaurar última vista
  const last = localStorage.getItem('nom025:last') || 'inicio';
  show(last);
})();

// Progreso con checklist de requisitos críticos
(function(){
  const checks = ['r1','r2','r3','r4','r5'].map(id => document.getElementById(id));
  const bar = document.getElementById('progressBar');
  const pct = document.getElementById('progressPct');
  function update(){
    const done = checks.filter(c => c.checked).length;
    const val = Math.round((done / checks.length) * 100);
    bar.value = val; pct.textContent = val + '%';
    localStorage.setItem('nom025:criticos', JSON.stringify(checks.map(c => c.checked)));
  }
  checks.forEach(c => {
    c.addEventListener('change', update);
  });
  // restaurar
  const saved = JSON.parse(localStorage.getItem('nom025:criticos') || 'null');
  if(Array.isArray(saved)){
    checks.forEach((c,i) => { c.checked = !!saved[i]; });
  }
  update();
})();

// Quiz
(function(){
  const form = document.getElementById('quizForm');
  const result = document.getElementById('quizResult');
  const reset = document.getElementById('resetQuiz');

  function score(){
    let pts = 0; let total = 3;
    const a1 = document.getElementById('q1').value.trim();
    const a2 = Number(document.getElementById('q2').value);
    const a3 = document.getElementById('q3').value.trim();
    if(a1 === '5') pts++;
    if(a2 === 70) pts++;
    if(a3 === 'espacio_lactancia') pts++;
    const pct = Math.round((pts/total)*100);
    let msg = '';
    if(pct === 100) msg = '¡Excelente! Dominas los puntos clave.';
    else if(pct >= 66) msg = '¡Muy bien! Revisa los detalles para llegar al 100%.';
    else msg = 'Te recomiendo repasar las secciones Objetivo y Requisitos.';
    result.textContent = `Puntaje: ${pct}% • ${msg}`;
    localStorage.setItem('nom025:quiz', JSON.stringify({a1,a2,a3,pct}));
  }

  form.addEventListener('submit', (ev) => {
    ev.preventDefault(); score();
  });
  reset.addEventListener('click', () => {
    form.reset(); result.textContent = '';
    localStorage.removeItem('nom025:quiz');
  });

  // Restaurar
  try {
    const saved = JSON.parse(localStorage.getItem('nom025:quiz')||'null');
    if(saved){
      document.getElementById('q1').value = saved.a1;
      document.getElementById('q2').value = saved.a2;
      document.getElementById('q3').value = saved.a3;
      result.textContent = `Puntaje previo: ${saved.pct}%`;
    }
  } catch(e){}
})();
