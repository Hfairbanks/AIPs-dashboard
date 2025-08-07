// 🐶 Random Dog Image
function getDogImage() {
  fetch('https://dog.ceo/api/breeds/image/random')
    .then(res => res.json())
    .then(data => {
      document.getElementById('dog-output').innerHTML = `<img src="${data.message}" alt="Dog" width="300"/>`;
    });
}

// 🐱 Random Cat Image
function getCatImage() {
  fetch('https://api.thecatapi.com/v1/images/search')
    .then(res => res.json())
    .then(data => {
      document.getElementById('cat-output').innerHTML = `<img src="${data[0].url}" alt="Cat" width="300"/>`;
    });
}

// ☀️ Weather Info (Mocked)
function getWeather() {
  const mockWeather = {
    location: 'New York',
    temperature: '22°C',
    condition: 'Sunny'
  };
  document.getElementById('weather-output').innerHTML = `
    <p>Location: ${mockWeather.location}</p>
    <p>Temperature: ${mockWeather.temperature}</p>
    <p>Condition: ${mockWeather.condition}</p>
  `;
}

// 💱 Currency Exchange Rates
function getExchangeRates() {
  fetch('https://api.exchangerate-api.com/v4/latest/USD')
    .then(res => res.json())
    .then(data => {
      const rates = data.rates;
      document.getElementById('currency-output').innerHTML = `
        <p>EUR: ${rates.EUR}</p>
        <p>GBP: ${rates.GBP}</p>
        <p>JPY: ${rates.JPY}</p>
      `;
    });
}

// 🎮 Trending Movies (Mocked)
function getMovies() {
  const mockMovies = ['Dune: Part Two', 'Spider-Man: Beyond the Spider-Verse', 'The Marvels'];
  document.getElementById('movies-output').innerHTML = `
    <ul>${mockMovies.map(movie => `<li>${movie}</li>`).join('')}</ul>
  `;
}

// 🧑‍💻 GitHub User Info
function getGitHubUser() {
  fetch('https://api.github.com/users/octocat')
    .then(res => res.json())
    .then(data => {
      document.getElementById('github-output').innerHTML = `
        <p><strong>${data.login}</strong></p>
        <img src="${data.avatar_url}" alt="GitHub Avatar" width="100"/>
        <p>Followers: ${data.followers}</p>
      `;
    });
}

// 🤣 Random Joke
function getJoke() {
  fetch('https://official-joke-api.appspot.com/random_joke')
    .then(res => res.json())
    .then(data => {
      document.getElementById('joke-output').innerHTML = `
        <p>${data.setup}</p>
        <p><strong>${data.punchline}</strong></p>
      `;
    });
}

// 📚 Public API Info
function getPublicApiInfo() {
  fetch('https://api.publicapis.org/entries')
    .then(res => res.json())
    .then(data => {
      const entry = data.entries[Math.floor(Math.random() * data.entries.length)];
      document.getElementById('publicapi-output').innerHTML = `
        <p><strong>${entry.API}</strong></p>
        <p>${entry.Description}</p>
        <a href="${entry.Link}" target="_blank">Visit API</a>
      `;
    });
}