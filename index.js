document.addEventListener("DOMContentLoaded", () => {
  // Initialize Locomotive Scroll
  const scroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
  });

  let api = "https://pokeapi.co/api/v2/pokemon?limit=70";
  let container = document.querySelector(".card-container");
  let allPokemonData = []; // Corrected variable name

  const fetchData = async () => {
    try {
      container.innerHTML = "<h1>Loading....</h1>";
      let response = await fetch(api);
      let result = await response.json();

      let pokemonData = await Promise.all(
        result.results.map(async (item) => {
          const newUrl = item.url;
          let response = await fetch(newUrl);
          let result2 = await response.json();
          return result2;
        })
      );

      allPokemonData = pokemonData;
      displayData(pokemonData);
    } catch (error) {
      console.log(error);
    }
  };

  const displayData = (pokemonData) => {
    container.innerHTML = "";
    if (pokemonData) {
      pokemonData.forEach((pokemon) => {
        container.innerHTML += `
          <div class="cards" data-scroll data-scroll-speed="1">
            <div class="img">
              <img src=${
                pokemon.sprites.other.dream_world.front_default
              } alt="">
            </div>
            <h2 class="name">${pokemon.name}</h2>
            <div class="type">
              <h2>${pokemon.types.map((type) => type.type.name).join(",")}</h2>
            </div>
            <div class="info">
              <h3 class="bold">Height: <span>${pokemon.height}</span></h3>
              <h3 class="bold">Weight: <span>${pokemon.weight}</span></h3>
              <h3 class="bold">Speed: <span>${
                pokemon.stats[5].base_stat
              }</span></h3>
            </div>
            <div class="power">
              <div class="exp">
                <p>${pokemon.base_experience}</p>
                <p class="bold">Experience</p>
              </div>
              <div class="attack">
                <p>${pokemon.stats[1].base_stat}</p>
                <p class="bold">Attack</p>
              </div>
              <div class="Ability">
                <p>${pokemon.abilities
                  .map((ability) => ability.ability.name)
                  .splice(0, 1)
                  .join(", ")}</p>
                <p class="bold">Ability</p>
              </div>
            </div>
          </div>`;
      });
      scroll.update(); // Update Locomotive Scroll
    } else {
      container.innerHTML = "<h1>No Data Found</h1>";
    }
  };

  const filterPokemon = (query) => {
    const filteredData = allPokemonData.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(query.toLowerCase())
    );
    displayData(filteredData);
  };

  document.querySelector("input").addEventListener("input", () => {
    const query = document.querySelector("input").value;
    filterPokemon(query);
  });

  fetchData();
});
