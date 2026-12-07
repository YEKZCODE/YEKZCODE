
const lijst = document.getElementById("pokemon-lijst");
const info = document.getElementById("pokemon-info");
const zoekbalk = document.getElementById("zoekbalk");
const laadMeer = document.getElementById("laad-meer");
const geenResultaat = document.getElementById("geen-resultaat");
const laadStatus = document.getElementById("laad-status");

let offset = 0;
let laden = false;

lijst.innerHTML = "";



function haalPokemonOp() {
    if (laden) {
        return;
    }

    laden = true;
    laadMeer.disabled = true;
    laadStatus.innerHTML = "Pokémon laden...";

    fetch("https://pokeapi.co/api/v2/pokemon?limit=20&offset=" + offset)
        .then(response => {
            if (!response.ok) {
                throw new Error("Pokémon ophalen mislukt");
            }

            return response.json();
        })
        .then(data => {
            data.results.forEach(pokemon => {
                const knop = document.createElement("button");

                knop.textContent = pokemon.name;
                knop.onclick = () => toonPokemon(pokemon.name);

                lijst.appendChild(knop);
            });

            offset = offset + data.results.length;

            zoekPokemon();

            laadStatus.innerHTML = "";

            if (data.next === null) {
                laadMeer.style.display = "none";
            }
        })
        .catch(error => {
            console.log("Fout bij ophalen Pokémon:", error);
            laadStatus.innerHTML = "Er ging iets mis met laden.";
        })
        .finally(() => {
            laden = false;
            laadMeer.disabled = false;
        });
}



function toonPokemon(naam) {
    info.innerHTML = "<p>Gegevens laden...</p>";

    fetch("https://pokeapi.co/api/v2/pokemon/" + naam)
        .then(response => {
            if (!response.ok) {
                throw new Error("Pokémon niet gevonden");
            }

            return response.json();
        })
        .then(data => {

            
            info.innerHTML = "<h2>" + data.name + "</h2>";
            info.innerHTML += "<p>Nummer: #" + data.id + "</p>";

            // Types
            const types = data.types.map(type => type.type.name).join(", ");
            info.innerHTML += "<p>Type: " + types + "</p>";

            // Statistieken
            info.innerHTML += "<h3>Statistieken</h3>";
            info.innerHTML += "<p>HP: " + data.stats[0].base_stat + "</p>";
            info.innerHTML += "<p>Aanval: " + data.stats[1].base_stat + "</p>";
            info.innerHTML += "<p>Verdediging: " + data.stats[2].base_stat + "</p>";
            info.innerHTML += "<p>Speciale aanval: " + data.stats[3].base_stat + "</p>";
            info.innerHTML += "<p>Speciale verdediging: " + data.stats[4].base_stat + "</p>";
            info.innerHTML += "<p>Snelheid: " + data.stats[5].base_stat + "</p>";

            // Lengte en gewicht
            info.innerHTML += "<p>Lengte: " + data.height / 10 + " meter</p>";
            info.innerHTML += "<p>Gewicht: " + data.weight / 10 + " kg</p>";

            // Afbeelding
            if (data.sprites.front_default) {
                info.innerHTML += "<img src='" + data.sprites.front_default + "' alt='" + data.name + "'>";
            }
        })
        .catch(error => {
            console.log("Fout bij ophalen gegevens:", error);
            info.innerHTML = "<p>Pokémon gegevens konden niet worden geladen.</p>";
        });
}



function zoekPokemon() {
    const zoektekst = zoekbalk.value.toLowerCase().trim();
    const knoppen = lijst.querySelectorAll("button");

    let gevonden = 0;

    knoppen.forEach(knop => {
        const naam = knop.textContent.toLowerCase();

        if (naam.includes(zoektekst)) {
            knop.style.display = "";
            gevonden++;
        } else {
            knop.style.display = "none";
        }
    });

    if (gevonden === 0 && !laden) {
        geenResultaat.innerHTML = "Geen Pokémon gevonden!";
    } else {
        geenResultaat.innerHTML = "";
    }
}



zoekbalk.addEventListener("input", zoekPokemon);



laadMeer.addEventListener("click", function() {
    haalPokemonOp();
});



haalPokemonOp();
