let inputfield = document.getElementById("inputfield");
let addbtn = document.getElementById("addbtn");
let listcontainer = document.getElementById("listcontainer");

let container = document.querySelector(".container");
let heading = document.querySelector(".heading");
let todoapp = document.querySelector(".todoapp");

addbtn.addEventListener("click", function () {

    if (inputfield.value.trim() === "") {
        alert("Please enter a task");
    }
    else {

        let li = document.createElement("li");

        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.alignItems = "center";
        li.style.width = "100%";
        li.style.backgroundColor = "#f2f4ff";
        li.style.padding = "12px 20px";
        li.style.marginTop = "15px";
        li.style.borderRadius = "25px";
        li.style.boxSizing = "border-box";

        let taskText = document.createElement("span");
        taskText.textContent = inputfield.value;

        let removeBtn = document.createElement("button");
        removeBtn.textContent = "remove";

        removeBtn.style.backgroundColor = "#ffd6e0";
        removeBtn.style.color = "crimson";
        removeBtn.style.border = "none";
        removeBtn.style.borderRadius = "20px";
        removeBtn.style.padding = "10px 20px";
        removeBtn.style.cursor = "pointer";

        removeBtn.addEventListener("click", function () {
            li.remove();
        });

        li.appendChild(taskText);
        li.appendChild(removeBtn);

        listcontainer.appendChild(li);

        inputfield.value = "";
    }
});



document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";



container.style.width = "500px";
container.style.Height = "400px";
container.style.backgroundColor = "ivory";
container.style.padding = "20px";
container.style.borderRadius = "15px";
container.style.border = "2px solid crimson";
container.style.boxShadow = "0 10px 30px rgba(255,105,180,0.3)";

heading.style.fontSize = "30px";
heading.style.marginTop = "50px";



todoapp.style.display = "flex";
todoapp.style.marginBottom = "20px";



inputfield.style.width = "100%";
inputfield.style.height = "50px";
inputfield.style.border = "none";
inputfield.style.borderRadius = "25px";
inputfield.style.paddingLeft = "20px";
inputfield.style.backgroundColor = "#e3e5ee";
inputfield.style.fontSize = "18px";



addbtn.style.backgroundColor = "pink";
addbtn.style.color = "crimson";
addbtn.style.border = "none";
addbtn.style.borderRadius = "25px";
addbtn.style.padding = "10px 30px";


listcontainer.style.listStyle = "none";
listcontainer.style.padding = "0";
listcontainer.style.width = "100%";