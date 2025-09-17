
const API_KEY = "29020c5430d4626e3749dd409932bd60";
    async function searchMovie() {
           const movieName = document.getElementById('movieInput').value.trim();
      if (!movieName) return;
      console.log(movieName);

      const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(movieName)}`;
      const res = await fetch(url);
      const data = await res.json();
      console.log(data);

      const movies = data.results;
         const resultDiv = document.getElementById('movieResult');


      //       if (movie) {
      //         resultDiv.innerHTML = `
      //     <h2 class="text-xl font-bold mb-2">${movie.title}</h2>
      // <p class="mb-2><strong>Release Data:</strong> ${movie.releases_data || 'N/A'}</p>
      // <p class=:"mb-2"><strong>Overview:</strong> ${movie.overview || 'No description available.'}</p>
      // ${movie.poster_path ?
      //             `<img src="https://image.tmdb.org/t/p/w300${movie.poster_path}" alt="${movie.title}" class="mt-2 rounded"/>`
      //             : ''
      //           }
      //       `;

      //       } else {
      //         resultDiv.innerHTML = `<p class="text-re-500">No movie found. </p>`;
      //       }


   const movieCards = movies.map(movie => `
<div class="bg-white rounded shadow p-4 flex flex-col w-[300px]">

    ${movie.poster_path 
      ? `<img src="https://image.tmdb.org/t/p/w300${movie.poster_path}" 
             alt="${movie.title}" 
             class="rounded mb-3">` 
      : `<div class="bg-gray-200 h-48 mb-3 flex items-center justify-center text-gray-500">No image</div>`}
    <h2 class="text-lg font-semibold mb-1">${movie.title}</h2>
    <p class="text-gray-600 text-sm mb-2">
      <strong>Release Date:</strong> ${movie.release_date || 'N/A'}
    </p>
    <p class="text-gray-800 text-sm flex-1">
      ${movie.overview || 'No description available.'}
    </p>
  </div>
`).join('');

resultDiv.innerHTML = movieCards;

    }




