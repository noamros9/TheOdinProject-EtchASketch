function gridCellHoverEffect(e) {
    e.target.classList.toggle('cell-hover');
}

function createGrid(gridDimension) {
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
    const gridDimension = 16;
    createGrid(gridDimension);
}


main();