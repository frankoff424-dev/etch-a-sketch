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
                function randomColor() {
                    return Math.floor(Math.random() * 150)
                }
                const newColor = `rgb(${randomColor()}, ${randomColor()}, ${randomColor()})`;
                div.style.backgroundColor = `${newColor}`
            })
        }
    }


}
createGrid(16)

// color: rgb(148, 152, 156);

//btn.style.backgroundColor = `${newColor}`