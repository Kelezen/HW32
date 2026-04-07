const input = document.getElementById('search')
const results = document.getElementById('results')

// debounce (чтобы не спамить API)
let timeout = null

input.addEventListener('input', () => {
  clearTimeout(timeout)

  timeout = setTimeout(() => {
    searchMovies()
  }, 400)
})

async function searchMovies() {
  const q = input.value.trim()

  if (q.length < 2) {
    results.innerHTML = ''
    return
  }

  try {
    const res = await fetch(`https://www.omdbapi.com/?apikey=5a75b4d5&s=${q}`)

    if (!res.ok) {
      results.innerHTML = 'Server error'
      return
    }

    const data = await res.json()

    results.innerHTML = ''

    if (data.Response === "False") {
      results.innerHTML = data.Error
      return
    }

    data.Search.forEach(m => {
      results.innerHTML += `
        <div class="card">
          <h4>${m.Title}</h4>
          <p>${m.Year}</p>
          <p>${m.Type}</p>
          <img src="${m.Poster !== "N/A" ? m.Poster : ""}">
        </div>
      `
    })

  } catch (e) {
    console.error(e)
    results.innerHTML = 'Error loading data'
  }
}