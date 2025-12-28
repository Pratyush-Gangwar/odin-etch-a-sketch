const btnElem = document.querySelector(".control button");
const inputElem = document.querySelector(".control input");
const container = document.querySelector(".container");

btnElem.addEventListener("click", () => handleInput());
inputElem.addEventListener("keydown", (event) => {
    if (event.key === "Enter") handleInput();
});

function handleInput() {
    const n = parseInt(inputElem.value);
    
    if (n > 30) {
        alert("Please enter a value less than or equal to 30");
        return;
    }

    setGrid( n );
}

function assignRandomColor(item) {
    const red = Math.floor( Math.random() * 256 );
    const green = Math.floor( Math.random() * 256 );
    const blue = Math.floor( Math.random() * 256 );

    item.style["background-color"] = `rgb( ${red}, ${green}, ${blue} )`;
}

function setGrid(n) {
    container.replaceChildren();

    const edge = 700;
    const gap = 5;
    const space = edge - gap * (n + 1);

    for(let i = 0; i < n * n; i++) {
        const item = document.createElement("div");

        item.style.width = `${ space / n }px`
        item.style.height = `${ space / n }px`;
        item.classList.add("item");

        item.addEventListener("mouseenter", () => assignRandomColor(item));
        container.appendChild(item);
    }
}

setGrid(16);