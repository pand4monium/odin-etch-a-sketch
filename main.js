const container = document.getElementById("container");

const generateGrid = (size = 16) => {
    container.innerHTML = "";
    for (let i = 0; i < size; i++) {
        container.appendChild(generateRow(size));
    }
}

const generateRow = (size = 16) => {
    const cellRow = document.createElement("div");
    cellRow.classList = "row";
    for (let i = 0; i < size; i++) {
        cellRow.innerHTML += `
            <div class="cell"></div>
        `;
    }
    return cellRow;
}

const getRandomColor = () => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
}

const changeColor = (cell) => {
    cell.style.backgroundColor = getRandomColor();
}

generateGrid();

const cells = document.querySelectorAll(".cell");
cells.forEach(cell => {
    cell.addEventListener("mouseover", () => changeColor(cell));
})