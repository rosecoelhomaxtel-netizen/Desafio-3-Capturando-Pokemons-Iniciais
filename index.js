// Desafio 3: Capturando Pokémons Iniciais (DIO)

function escolherPokemon(escolhaDoTreinador) {
    let pokemonEscolhido;

    if (escolhaDoTreinador === 1) {
        pokemonEscolhido = "Bulbasaur";
    } else if (escolhaDoTreinador === 2) {
        pokemonEscolhido = "Charmander";
    } else if (escolhaDoTreinador === 4) {
        pokemonEscolhido = "Pikachu";
    } else {
        pokemonEscolhido = "Mewtwo";
    }

    return `Voce escolheu o ${pokemonEscolhido} como seu Pokemon inicial.`;
}

// Testes locais no Node.js
console.log(escolherPokemon(1)); // Voce escolheu o Bulbasaur como seu Pokemon inicial.
console.log(escolherPokemon(2)); // Voce escolheu o Charmander como seu Pokemon inicial.
console.log(escolherPokemon(4)); // Voce escolheu o Pikachu como seu Pokemon inicial.
console.log(escolherPokemon(5)); // Voce escolheu o Mewtwo como seu Pokemon inicial.