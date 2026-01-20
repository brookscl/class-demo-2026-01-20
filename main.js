const p = document.createElement("p");
p.textContent = "Hello World";
p.id = "added-node";
document.body.appendChild(p);

// Get the button so that we can add a click event listener to it
const button = document.getElementById("myButton");

function modifyText() {
    console.log("I'm in the modifyText function");
    const newNode = document.getElementById("added-node");
    newNode.textContent = "Text modified after button click!";
}

button.addEventListener("click", modifyText);

// Modify a label to strikethrough when a checkbox is checked
function toggleStrikethrough(checkbox) {
    const label = checkbox.nextElementSibling;
    if (checkbox.checked) {
        label.classList.add('completed');
    } 
    else {
        label.classList.remove('completed');
    }
}