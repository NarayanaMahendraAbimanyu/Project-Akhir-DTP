const apiUrl = "https://pokeapi.co/api/v2/pokemon?limit=150";
const listContainer = document.getElementById("pokemon-list");
const searchBar = document.getElementById("searchBar");
let allPokemon = [];

async function loadPokemonList() {
  try {
    const response = await fetch(apiUrl);
    const data = await response.json();

    for (const pokemon of data.results) {
      const pokeDetails = await fetch(pokemon.url).then(r => r.json());
      allPokemon.push(pokeDetails);
    }
    allPokemon.sort((a, b) => a.name.localeCompare(b.name));
    renderPokemon(allPokemon);
  } catch (error) {
    pokemonList.innerHTML = "<p>Error loading Pokémon.</p>";
  }
}

function renderPokemon(pokemonArray) {
    listContainer.innerHTML = "";
    pokemonArray.forEach(pokeData => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${pokeData.sprites.front_default}" alt="${pokeData.name}">
            <h3>${pokeData.name.toUpperCase()}</h3>
            <p>Type : ${pokeData.types.map(t => t.type.name).join(", `")}</p>
        `;
        card.onclick = () => {
            window.location.href = `detail.html?id=${pokeData.id}`;
        };
        listContainer.appendChild(card);
    });
}

searchBar.addEventListener("input", function() {
    const searchText = this.value.toLowerCase();
    const filtered = allPokemon.filter(p => 
        p.name.toLowerCase().startsWith(searchText)
    );
    if (filtered.length === 0) {
        listContainer.innerHTML = `<p>Tidak ada Pokémon yang berawalan huruf "${searchText}"</p>`;
        } else {
        renderPokemon(filtered);
    } 
});

loadPokemonList();