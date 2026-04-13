const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const result = document.getElementById("result");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const word = input.value.trim();

  if (!word) {
    result.textContent = "Please enter a word.";
    return;
  }

  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);

    if (!res.ok) {
      throw new Error("Word not found");
    }

    const data = await res.json();

    const entry = data[0];

    result.innerHTML = `
      <h2>${entry.word}</h2>
      <p><strong>Meaning:</strong> ${entry.meanings[0].definitions[0].definition}</p>
    `;

  } catch (error) {
    result.textContent = "No definition found for that word.";
  }
});