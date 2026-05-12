const getSchemeBtn = document.getElementById("btn-get-scheme");
const inputColor = document.querySelector(".input__color");
const colorModeSelector = document.getElementById("color-mode-selector");

getSchemeBtn.addEventListener("click", function (e) {
  e.preventDefault();
  fetch(
    `https://www.thecolorapi.com/scheme?hex=${inputColor.value.slice(1)}&&mode=${colorModeSelector.value}`,
    { method: "GET" },
  )
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      for (let i = 0; i < data.count; i++) {
        document
          .querySelector(`.column-${i + 1}`)
          .querySelector(".content__column-color").style.backgroundColor =
          data.colors[i].hex.value;
        document
          .querySelector(`.column-${i + 1}`)
          .querySelector(".content__column-code").textContent =
          data.colors[i].hex.value;
        console.log(data.colors[i].hex.value);
      }
    });
});
