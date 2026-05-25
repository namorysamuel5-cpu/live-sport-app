async function loadMatches() {
  const container = document.getElementById("matches");

  const matches = await getMatches();

  container.innerHTML = "";

  matches.forEach(m => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${m.teams.home.name} vs ${m.teams.away.name}</h3>
      <p>Score: ${m.goals.home ?? 0} - ${m.goals.away ?? 0}</p>
      <p>Status: ${m.fixture.status.long}</p>
    `;

    container.appendChild(div);
  });
}

loadMatches();
setInterval(loadMatches, 15000);