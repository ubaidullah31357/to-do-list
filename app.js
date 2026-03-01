let todoContainer = document.getElementsByClassName ("todo_container");
let heading = document.getElementById ("heading");
let listInput = document.getElementById ("list_input");
let store = document.getElementById ("store");
let inButton = document.getElementById ("in_button");
let keyInput = document.getElementById ("key_input");
let descrInput = document.getElementById ("descr_input");
let list = document.getElementById ("list");

inButton.addEventListener ("click", () => {
    if (keyInput.value != "") {
        let li = document.createElement ("li");

        let keyIn = keyInput.value;
        let descrIn = descrInput.value;
        li.textContent = keyIn.concat (" ", descrIn)
        store.appendChild(li);

        localStorage.setItem (keyIn, descrIn)
        addStyle (li);
        // remove(keyIn);
    }
});
// inButton.addEventListener ("keydown", (e) => {
//     if (e.key == "Enter") {
//         if (keyInput.value != "") {
//             let li = document.createElement ("li");
    
//             let keyIn = keyInput.value;
//             let descrIn = descrInput.value;
//             li.textContent = keyIn.concat (" ", descrIn)
//             store.appendChild(li);
    
//             localStorage.setItem (keyIn, descrIn)
//             addStyle (li);
//             remove(keyIn);
//         }
//     }
// });

function addStyle (element) {
    element.addEventListener ("click", function() {
        this.style.color = "red";
        this.style.textDecoration = "line-through";
    });
}
// function remove (key) {
//     if (key.style.color = "red") {
//         localStorage.removeItem (key)
//     }
// }

// inButton.addEventListener("click", function(){
//     const li = document.createElement("li")
//     li.textContent = keyInput.value;
//     console.log(li);
//     list.appendChild(li)
// })