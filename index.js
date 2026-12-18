const container = document.querySelector("#container");
const btn = document.querySelector("#btn")


btn.addEventListener("click", function () {
    const input = parseInt(prompt("How many squares per side for the  grid"))
    createGrid(input)
})



function createGrid(gridSize) {
    if (isNaN(gridSize)) {
        alert("Pls provide a number from 1-100. Try again")
    }
    else if (gridSize > 100 || gridSize < 1) {
        alert("The grid size should be a number from 1-100. Try again")
    } else {
        container.replaceChildren()
        for (let i = 0; i < (gridSize * gridSize); i++) {
            const div = document.createElement("div")
            container.appendChild(div)

            div.style.width = `${(640 / gridSize)}px`;
            div.style.height = `${(640 / gridSize)}px`;

            div.addEventListener("mouseenter", function () {
                div.style.backgroundColor = "lightblue"
            })
        }
    }


}
createGrid(16)