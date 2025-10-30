const search = document.querySelector("#search");
const submit = document.querySelector("#submit");
const clear = document.querySelector("clear");
const form = document.querySelector("form");
const imageWrapper = document.querySelector(".imageWrapper");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = search.value.trim();
  console.log("Sub Çalıştı ve Search: ", value);
  fetch(`https://api.unsplash.com/search/photos?query=${value}`, {
    method: "GET",
    headers: {
      Authorization: "Client-ID 3tu1ayweenEiC1IClyxpEAYCi3LgagupRQpn1F5jeK0",
    },
  })
    .then((res) => res.json())
    .then((data) =>
      data.results.forEach((e) => {
        addImagetoUI(e.urls.small);
      })
    );
});
function addImagetoUI(url) {
  console.log(`Eklenen URL = ${url}`);
  const img = document.createElement("img");
  img.setAttribute("src", url);
  imageWrapper.appendChild(img);
}
