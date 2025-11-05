let isMouseDown = false;

function getRandomInteger(min, max) {
    min = Math.ceil(min); // Ensure min is an integer
    max = Math.floor(max); // Ensure max is an integer
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


function gridCellHoverEffect(e) {
    if (isMouseDown) {
        e.target.classList.toggle('cell-hover');
        const rgbValue = `rgb(${getRandomInteger(0, 255)}, ${getRandomInteger(0, 255)},${getRandomInteger(0, 255)})`
        e.target.style.backgroundColor = rgbValue;
    }
}

function createGridSizeButton() {
    const gridSizeButton = document.createElement('button');
    gridSizeButton.textContent = "To Change Grid Size Press Here"

    gridSizeButton.addEventListener('click', () => {
        const userGridSize = prompt("Please enter the desired grid size:");
        gridSizeButton.id = "grid-size-button"
        createGrid(parseInt(userGridSize));
    })

    const navButtons = document.querySelector("#buttons");
    navButtons.appendChild(gridSizeButton);
}


function createClearButton() {
    const clearButton = document.createElement("button");
    clearButton.id = "clearButton";
    clearButton.textContent = "Clear";

    clearButton.addEventListener('click', () => {
        const gridCells = document.querySelectorAll(".gridCell");
        gridCells.forEach((cell) => {
            cell.classList.remove('cell-hover');
            cell.style.backgroundColor = "white";
        });
    });

    const navButtons = document.querySelector("#buttons");
    navButtons.appendChild(clearButton);

}

function createNegativeButton() {
    const negativeButton = document.createElement("button");
    negativeButton.id = "negative";
    negativeButton.textContent = "Negative";

    negativeButton.addEventListener('click', () => {
        const gridCells = document.querySelectorAll(".gridCell");
        gridCells.forEach((cell) => {
            cell.classList.toggle('cell-hover');
        });
    });

    const navButtons = document.querySelector("#buttons");
    navButtons.appendChild(negativeButton);

}


function createGrid(gridDimension) {
    const existingGrid = document.getElementById("grid")
    if (existingGrid) {
        existingGrid.remove();
    }

    const grid = document.createElement("div");
    grid.id = "grid";
    for (let i = 0; i < gridDimension; i++) {
        const rowDiv = document.createElement("div");
        rowDiv.classList.add('row');
        for (let j = 0; j < gridDimension; j++) {
            const columnDiv = document.createElement("div");
            columnDiv.classList.add('gridCell');
            columnDiv.addEventListener('mousedown', () => { isMouseDown = true; });
            columnDiv.addEventListener('mouseup', () => { isMouseDown = false; });
            columnDiv.addEventListener('mouseover', e => gridCellHoverEffect(e));
            rowDiv.appendChild(columnDiv);
        }
        grid.appendChild(rowDiv);
    }
    document.body.appendChild(grid);
}


function main() {
    const DEFAULT_GRID_DIMENSIOM = 16;
    createGridSizeButton();
    createClearButton();
    createNegativeButton();
    createGrid(DEFAULT_GRID_DIMENSIOM);
}


main();