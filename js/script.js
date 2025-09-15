//fetch
let movies = [];
let offcanvas = null;

fetch("https://japceibal.github.io/japflix_api/movies-data.json")
.then(res => res.json())
.then(data => {
    movies = data;

    offcanvas = new bootstrap.Offcanvas(document.getElementById('offcanvasTop'));
})

// filtro de busqueda
let inputBuscar = document.getElementById("inputBuscar");
let btnBuscar = document.getElementById("btnBuscar");
let lista = document.getElementById("lista");

btnBuscar.addEventListener("click", () => {
    let busqueda = inputBuscar.value.toLowerCase();

    let results = movies.filter(movie => {
        return (movie.title.toLowerCase().includes(busqueda) ||
                movie.tagline.toLowerCase().includes(busqueda) ||
                movie.overview.toLowerCase().includes(busqueda) ||
                movie.genres.some(genre => genre.name.toLowerCase().includes(busqueda)));
                });

    lista.innerHTML = "";

    if(results.length === 0) {
        lista.innerHTML = "<p>No se encontraron peliculas.</p>";
    } else {
        results.forEach(movie => {
            let listItem = document.createElement("li");
            listItem.className = "list-group-item bg-dark text-light";
            listItem.style.cursor = "pointer";
    
            listItem.innerHTML = `
                <div class="d-flex justify-content-between align-items-center">
                    <h5 class="mb-1">${movie.title}</h5>
                    <div>${mostrarEstrellas(movie.vote_average)}</div>
             </div>
                <p class="text-muted mb-0">${movie.tagline || 'Sin tagline'}</p>
            `;
    
                lista.appendChild(listItem);

                listItem.addEventListener('click', () => {
                mostrarDetallesPelicula(movie);
            });
        });
    }
});

//enter
inputBuscar.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        btnBuscar.click();
    }
});

//estrellas las divide en 2 para hacer calificacion de hasta 5
function mostrarEstrellas(puntuacion) {
    const numeroEstrellas = puntuacion / 2;
    const estrellasLlenas = Math.floor(numeroEstrellas);
    const tieneMediaEstrella = numeroEstrellas - estrellasLlenas >= 0.5;

    let htmlEstrellas = "";

    for (let i = 0; i < estrellasLlenas; i++) {
        htmlEstrellas += '<span class="fa fa-star checked"></span>';
    }

    if (tieneMediaEstrella) {
        htmlEstrellas += '<span class="fa fa-star-half-o checked"></span>';
    }

    const estrellasVacias = 5 - estrellasLlenas - (tieneMediaEstrella ? 1 : 0);
    for (let i = 0; i < estrellasVacias; i++) {
        htmlEstrellas += '<span class="fa fa-star-o"></span>';
    }

    return htmlEstrellas;
}



//muestra los detalles

function mostrarDetallesPelicula(pelicula) {
    document.getElementById('offcanvasTitle').textContent = pelicula.title;
    document.getElementById('offcanvasOverview').textContent = pelicula.overview;

    const genresContenedor = document.getElementById('offcanvasGenres');
    genresContenedor.innerHTML = '';
    pelicula.genres.forEach(genre => {
        const badge = document.createElement('span');
        badge.className = 'badge bg-primary me-2';
        badge.textContent = genre.name;
        genresContenedor.appendChild(badge);
    });


    const dropdownInfo = document.getElementById('dropdownInfo');
    dropdownInfo.innerHTML = `
    <li><span class="dropdown-item-text text-light">Año: ${new Date(pelicula.release_date).getFullYear()}</span></li>
        <li><span class="dropdown-item-text text-light">Duración: ${pelicula.runtime} minutos</span></li>
        <li><span class="dropdown-item-text text-light">Presupuesto: $${pelicula.budget.toLocaleString()}</span></li>
        <li><span class="dropdown-item-text text-light">Ganancias: $${pelicula.revenue.toLocaleString()}</span></li>
    `;

    if (offcanvas) {
        offcanvas.show();
    }
}
