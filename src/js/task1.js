import { success, error } from "@pnotify/core";
import "@pnotify/core/dist/PNotify.css";
import "@pnotify/core/dist/BrightTheme.css";

const keys = ["a", "b", "c", "d", "g", "f", "j", "k", "p", "i"];
let currentKeyIndex = 0;

const keyElement = document.querySelector("[data-key]");
const newGameBtn = document.querySelector("[data-btn]");

document.addEventListener("keydown", (event) => {
  if (event.key === keys[currentKeyIndex]) {
    success({
      text: `Натиснута : ${event.key}`,
      delay: 1000,
    });
    currentKeyIndex = Math.floor(Math.random() * keys.length);
    keyElement.textContent = keys[currentKeyIndex];
  } else {
    error({
      text: `Натиснута : "${event.key}" а потрібно "${keys[currentKeyIndex]}"`,
      delay: 1000,
    });
  }
});

newGameBtn.addEventListener("click", () => {
  currentKeyIndex = Math.floor(Math.random() * keys.length);
  keyElement.textContent = keys[currentKeyIndex];
});
