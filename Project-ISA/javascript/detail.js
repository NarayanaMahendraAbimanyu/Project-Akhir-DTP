const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const section = document.getElementById("pokemon-detail")

async function loadingDetail() {
  try {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await response.json();

    document.getElementById("img-detail").src = data.sprites.other['official-artwork'].front_default;
    document.getElementById("nama-detail").innerText = data.name.toUpperCase();
    document.getElementById("type").innerText = data.types.map(t => t.type.name).join(", ");
    document.getElementById("ability").innerText = data.abilities.map(a => a.ability.name).join(", ");
    document.getElementById("statistic").innerHTML = data.stats.map(s => `<p>${s.stat.name} : ${s.base_stat}</p>`).join("");

  } catch (error) {
    section.innerHTML = "<p>Gagal memuat detail Pokemon.</p>";
  }
}

loadingDetail()