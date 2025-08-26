import "./style.css";
import { getData } from "./request";
import { updateMainUi } from "./updateUi";
const form = document.querySelector("form") as HTMLFormElement;
const input = form.querySelector("input") as HTMLInputElement;
const notusername = document.getElementById("notusername") as HTMLElement;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (input.value.trim() == "") {
    notusername.classList.add("show");
    return;
  }
  getData("https://api.github.com/users/" + input.value)
    .then((data) => {
      notusername.classList.remove("show");
      updateMainUi(data);
    })
    .catch((error) => {
      notusername.classList.add("show");
      console.log(error);
    });
});
