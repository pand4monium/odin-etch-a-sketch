const container = document.getElementById("container");

const generateGrid = (size = 16) => {
    container.innerHTML = "";
    for (let i = 0; i < size; i++) {
        container.appendChild(generateRow(size));
    }

    const cells = document.querySelectorAll(".cell");
    cells.forEach(cell => {
    cell.addEventListener("mouseover", () => changeColor(cell));
    })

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

const changeSizeBtn = document.getElementById("size");


changeSizeBtn.addEventListener("click", () => {
    let newSize = prompt("Enter new size of grid: (max: 100)")
    let check = newSize.match(/[0-9]+/) && parseInt(newSize) < 101;
    while (!check) {
        newSize = prompt("Input was invalid, please try again.")
        check = newSize.match(/[0-9]+/) && parseInt(newSize) < 101;
    }

    generateGrid(newSize);
})
