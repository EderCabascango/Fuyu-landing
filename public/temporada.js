// Fuyu · temporada navideña: copos de nieve en la portada (se omiten si el usuario pide menos movimiento).

(() => {
    const capa = document.getElementById('nieve');
    if (!capa || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cantidad = window.innerWidth < 720 ? 28 : 56;
    const aleatorio = (min, max) => min + Math.random() * (max - min);
    const fragmento = document.createDocumentFragment();

    for (let i = 0; i < cantidad; i++) {
        const copo = document.createElement('span');
        copo.className = 'copo';
        copo.style.setProperty('--s', `${aleatorio(4, 11).toFixed(1)}px`);
        copo.style.setProperty('--o', aleatorio(0.5, 0.95).toFixed(2));
        copo.style.setProperty('--d', `${aleatorio(9, 20).toFixed(1)}s`);
        copo.style.setProperty('--r', `${(-aleatorio(0, 20)).toFixed(1)}s`);
        copo.style.setProperty('--x', `${aleatorio(-40, 40).toFixed(0)}px`);
        copo.style.left = `${aleatorio(0, 100).toFixed(1)}%`;
        fragmento.appendChild(copo);
    }
    capa.appendChild(fragmento);
})();
