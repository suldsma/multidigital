// ==========================================
// GALERÍA DE TRABAJOS
// ==========================================
const grupo = (categoria, titulo, archivos) =>
    archivos.map(f => ({ foto: 'trabajos/' + f, categoria, titulo }));

const TRABAJOS = [
    ...grupo('Agendas', 'Agenda personalizada', [
        'Agenda-1.jpg', 'Agenda-2.jpg', 'Agenda-3.jpg', 'Agenda-4.jpg', 'Agenda-5.jpg',
        'Agenda-6.jpg', 'Agenda-7.jpg', 'Agenda-8.jpg', 'Agenda-9.jpg', 'Agenda10.jpg',
        'Agenda-11.jpg', 'Agenda-12.jpg', 'Agenda13.jpg', 'Agenda-14.jpg',
        'Agenda-15.jpg', 'Agenda-16.jpg', 'Agenda-17.jpg'
    ]),
    ...grupo('Stickers', 'Stickers personalizados', [
        'Stikers-1.jpg', 'Stikers-3.jpeg', 'Stikers-4.jpg', 'Stikers-5.jpg'
    ]),
    ...grupo('Tarjetas', 'Tarjetas personalizadas', [
        'Tarjeta-1.jpg', 'Tarjeta-2.jpg', 'Tarjeta-3.jpg', 'Tarjeta-4.jpg',
        'Tarjeta-5.jpg', 'Tarjeta-6.jpg', 'Tarjeta-7.jpg', 'Stikers-2.jpg'
    ]),
    ...grupo('Escolar', 'Material escolar', [
        'Escolres-3.jpg', 'Escolares-4.jpg', 'Escolares-5.jpg', 'Escolares-6.jpg',
        'Escolares-7.jpg', 'Escolares-8.jpg'
    ]),
    ...grupo('Toppers', 'Toppers para torta', ['Topper-1.jpg']),
    ...grupo('Candy Bar', 'Candy bar', ['CandyBar-1.jpg', 'CandyBar-2.jpg']),
    ...grupo('Banderines', 'Banderines', ['Banderin-2.jpg']),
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