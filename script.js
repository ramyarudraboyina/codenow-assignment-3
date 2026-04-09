var body = document.querySelector("body");
var btn = document.querySelector("#btn");
var icon = document.querySelector("#icon");

btn.addEventListener("click", () => {
    if (btn.innerHTML == "ON") {
        body.classList.add("light");
        btn.innerHTML = "OFF";
        icon.classList.remove("ri-lightbulb-line");
        icon.classList.add("ri-lightbulb-fill");
    } else {
        body.classList.remove("light");
        btn.innerHTML = "ON";
        icon.classList.remove("ri-lightbulb-fill");
        icon.classList.add("ri-lightbulb-line");
    }
});