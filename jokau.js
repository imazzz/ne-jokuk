
const games = [
  {
    name: "2048",
    file: "cl2048.html",
    category: "Clásicos"
  },
  {
    name: "Among Us",
    file: "clamongus.html",
    category: "Acción"
  },
  {
    name: "Geometry Dash Lite",
    file: "clgdlite.html",
    category: "Acción"
  },
  {
    name: "Run 2",
    file: "clrun2.html",
    category: "Aventura"
  }
];

const grid = document.getElementById("gamesGrid");
const search = document.getElementById("gameSearch");

function showGames(list) {
  grid.innerHTML = "";

  list.forEach(game => {
    const card = document.createElement("a");
    card.className = "game-card";
    card.href = game.file;

    card.innerHTML = `
      <div class="game-icon">🎮</div>
      <h3>${game.name}</h3>
      <p>${game.category}</p>
    `;

    grid.appendChild(card);
  });
}

search.addEventListener("input", () => {
  const value = search.value.toLowerCase();

  showGames(
    games.filter(game =>
      game.name.toLowerCase().includes(value)
    )
  );
});

document.querySelectorAll("#categories button").forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    showGames(
      category === "Todos"
        ? games
        : games.filter(game => game.category === category)
    );
  });
});

showGames(games);
