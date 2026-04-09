var box = document.querySelector("#box");
var btn = document.querySelector("#btn");

let count = 1;

btn.addEventListener("click", () => {
    let btnEle = document.createElement("button");
    btnEle.classList.add("btn");
    btnEle.innerHTML = "submit " + count;
    count++;

    box.appendChild(btnEle);

    // event for removing button
    btnEle.addEventListener("click", () => {
        btnEle.remove();
    });
});