document.querySelectorAll('.pillar-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const idx = tab.dataset.pillar;
    document.querySelectorAll('.pillar-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.pillar-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('panel-' + idx).classList.add('active');
    document.querySelector('.panels-wrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
