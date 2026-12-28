// ==========================================
// GALERÍA DE TRABAJOS
// Para sumar una foto: guardala en la carpeta "trabajos"
// y agregá una línea como esta a la lista:
// { foto: 'trabajos/topper-1.jpg', categoria: 'Toppers', titulo: 'Topper de unicornio' },
// ==========================================
const TRABAJOS = [
    { foto: 'image/imagen2.jpg', categoria: 'Stickers', titulo: 'Stickers personalizados' },
    { foto: 'image/imagen3.jpg', categoria: 'Toppers', titulo: 'Topper para torta' },
    { foto: 'image/imagen10.jpg', categoria: 'Banderines', titulo: 'Banderines decorativos' },
    { foto: 'image/imagen4.jpg', categoria: 'Candy Bar', titulo: 'Etiquetas para candy bar' },
    { foto: 'image/imagen7.jpg', categoria: 'Agendas', titulo: 'Agenda personalizada' },
    { foto: 'image/imagen9.jpg', categoria: 'Escolar', titulo: 'Material escolar' },
    { foto: 'trabajos/Agendas-1.jpg', categoria: 'Agendas', titulo: 'Agendas' },
];

(() => {
    const POR_TANDA = 12;
    const grid = document.getElementById('galeria-grid');
    const filtros = document.getElementById('galeria-filtros');
    const btnMas = document.getElementById('galeria-mas');
    const visor = document.getElementById('visor');
    let lista = TRABAJOS, visibles = POR_TANDA, actual = 0;

    function dibujar() {
        grid.replaceChildren(...lista.slice(0, visibles).map((t, i) => {
            const boton = document.createElement('button');
            boton.type = 'button';
            boton.className = 'galeria-item';
            const img = document.createElement('img');
            img.src = t.foto;
            img.alt = t.titulo;
            img.loading = 'lazy';
            boton.append(img);
            boton.addEventListener('click', () => { mostrar(i); visor.showModal(); });
            return boton;
        }));
        btnMas.hidden = visibles >= lista.length;
    }

    function mostrar(i) {
        actual = (i + lista.length) % lista.length;
        const t = lista[actual];
        const img = document.getElementById('visor-img');
        img.src = t.foto;
        img.alt = t.titulo;
        document.getElementById('visor-titulo').textContent = t.titulo;
        const texto = `¡Hola! Vi en la página "${t.titulo}" y quiero uno así. ¿Me pasan información y precio?`;
        document.getElementById('visor-wa').href =
            `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
    }

    ['Todos', ...new Set(TRABAJOS.map(t => t.categoria))].forEach(cat => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = cat;
        b.setAttribute('aria-pressed', cat === 'Todos');
        b.addEventListener('click', () => {
            filtros.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
            lista = cat === 'Todos' ? TRABAJOS : TRABAJOS.filter(t => t.categoria === cat);
            visibles = POR_TANDA;
            dibujar();
        });
        filtros.append(b);
    });

    btnMas.addEventListener('click', () => { visibles += POR_TANDA; dibujar(); });
    visor.querySelector('.visor-cerrar').addEventListener('click', () => visor.close());
    visor.querySelectorAll('.visor-flecha').forEach(b =>
        b.addEventListener('click', () => mostrar(actual + Number(b.dataset.paso))));
    visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });
    visor.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') mostrar(actual - 1);
        if (e.key === 'ArrowRight') mostrar(actual + 1);
    });

    dibujar();
})();