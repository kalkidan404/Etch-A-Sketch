let bttn = document.querySelector(".bttn");
let inputValue = document.querySelector(".input");
let container = document.querySelector(".container");

bttn.addEventListener("click", (event) => {
  event.preventDefault();
  container.innerHTML = "";
  let size = parseInt(inputValue.value);
  container.style.setProperty("--columns", size);
  container.style.setProperty("--rows", size);
  if (isNaN(size) || size <= 0 || size > 20) {
    // Handle invalid input, e.g., display an alert or a message
    alert("Please enter a valid positive number for the size.");
    return; // Exit the event listener
  }
  const total = size * size;
  for (let i = 0; i < total; ++i) {
    let divs = document.createElement("div");

    container.appendChild(divs);
    divs.style.cssText = `
    background-color:#004225;
     border: 1px solid lightgray;
     box-sizing: border-box; 
     flex-basis:calc(100% / var(--columns));
     height: calc(100% / var(--rows));  `;
    let factor = 0.85;

    let r = 0;
    let g = 66;
    let b = 37;
    divs.addEventListener("mouseenter", () => {
      if (g > 0 || b > 0) {
        g = Math.round(factor * g);
        b = Math.round(factor * b);
        r = Math.round(factor * r);
      }
      divs.style.backgroundColor = `rgb(${r},${g}, ${b})`;
    });
  }
});
