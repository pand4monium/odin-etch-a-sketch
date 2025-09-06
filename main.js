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
            <div class="cell"><div>
        `;
    }
    return cellRow;
}

generateGrid();