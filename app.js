function createGridSizeButton() {
    const gridSizeButton = document.createElement('button');
    gridSizeButton.textContent = "To Change Grid Size Press Here"
    gridSizeButton.addEventListener('click', () => {
        const userGridSize = prompt("Please enter the desired grid size:");
        gridSizeButton.id = "grid-size-button"
        createGrid(parseInt(userGridSize));
    })
    document.body.prepend(gridSizeButton);
}


function gridCellHoverEffect(e) {
    e.target.classList.toggle('cell-hover');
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
    createGrid(DEFAULT_GRID_DIMENSIOM);
}


main();