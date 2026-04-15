const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const result = document.getElementById("result");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let word = input.value;

  if (word === "") {
    result.innerText = "enter a word";
  } else {
    fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + word)
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        result.innerHTML =
          "<h2>" + data[0].word + "</h2>" +
          "<p>" + data[0].meanings[0].definitions[0].definition + "</p>";
      })
      .catch(function () {
        result.innerText = "word not found";
      });
  }
});