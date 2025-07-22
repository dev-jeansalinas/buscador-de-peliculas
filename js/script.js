document.getElementById('searchButton').addEventListener('click', searchMovies)

let api_key = '2f9bccc14692ba689a1863cc8b04ba01'
let urlBase = 'https://api.themoviedb.org/3/search/movie'
let urlImg = 'https://image.tmdb.org/t/p/w500'
let lang = 'es'

let resultContainer = document.getElementById('results')

function searchMovies(){

    resultContainer.innerHTML = 'Cargando...⌛'
    let searchInput = document.getElementById('searchInput').value

    fetch(`${urlBase}?api_key=${api_key}&query=${searchInput}&language=${lang}`)
    .then(response => response.json())
    .then(response => displayMovies(response.results))
}

function displayMovies(movies){
    
    resultContainer.innerHTML = ''

    if(movies.length === 0){
        resultContainer.innerHTML = '<p>No se encontraron resultados para tu búsqueda</p>'
        return
    }

    movies.forEach(movie => {
        let movieDiv = document.createElement('div')
        movieDiv.classList.add('movie')

        let title = document.createElement('h2')
        title.textContent = movie.title

        let releaseDate = document.createElement('p')
        releaseDate.textContent =  `Fecha de lanzamiento: ${movie.release_date}`

        let overview = document.createElement('p')
        overview.textContent = movie.overview

        let posterPath = urlImg + movie.poster_path

        let poster = document.createElement('img')
        poster.src = posterPath

        let votes = document.createElement('p')
        let vote = parseInt(movie.vote_average)
        votes.innerText = '⭐'.repeat(vote) + `(${vote})`

        movieDiv.appendChild(poster)
        movieDiv.appendChild(title)
        movieDiv.appendChild(releaseDate)
        movieDiv.appendChild(overview)
        movieDiv.appendChild(votes)

        resultContainer.appendChild(movieDiv)
    });
}