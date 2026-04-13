console.log("script started");

function processForm(event) {
    event.preventDefault();
    console.log("click");
}

let fnameInput = document.getElementById("firstname");
let firstname = fnameInput.value;
console.log(firstname);

let dataInput = document.getElementById("birthdate");
let birthdate = dataInput.value;
console.log(birthdate);