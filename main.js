const user_email = document.querySelector("#user_email");
const user_password = document.querySelector("#user_password");
const user_confirm_password = document.querySelector("#user_confirm_password");
const heading_txt = document.querySelector("#heading_txt");

const submitBtn = document.querySelector("#submitBtn");
const submitBtn2 = document.querySelector("#submitBtn2");
const submitBtn3 = document.querySelector("#submitBtn3");

const input_container = document.querySelectorAll(".input_container");
const inputFields = document.querySelectorAll(".input_field");
const submitBtns = document.querySelectorAll(".submit_btn");

let emailContainer = input_container[0];
let passwordContainer = input_container[1];
let confirmPasswordContainer = input_container[2];

for (let i = 0; i < inputFields.length; i++) {
  inputFields[i].addEventListener("input", function () {
    if (i < 2) {
      if (this.value !== "") {
        submitBtns[i].style.pointerEvents = "all";
        submitBtns[i].classList.add("active");
      } else {
        submitBtns[i].style.pointerEvents = "none";
        submitBtns[i].classList.remove("active");
      }
    }

    if (
      user_password.value !== "" &&
      user_confirm_password.value !== "" &&
      user_password.value === user_confirm_password.value
    ) {
      submitBtns[2].style.pointerEvents = "all";
      submitBtns[2].classList.add("active");
    } else {
      submitBtns[2].style.pointerEvents = "none";
      submitBtns[2].classList.remove("active");
    }
  });
}

submitBtn.addEventListener("click", () => {
  emailContainer.classList.add("done");
  emailContainer.classList.remove("active");
  passwordContainer.classList.add("active");
  confirmPasswordContainer.classList.add("center");
  heading_txt.textContent = "Now create a password";
});

submitBtn2.addEventListener("click", () => {
  passwordContainer.classList.add("done");
  passwordContainer.classList.remove("active");
  confirmPasswordContainer.classList.add("active");
  confirmPasswordContainer.classList.remove("center");
  heading_txt.textContent = "Confirm your password";
});

submitBtn3.addEventListener("click", () => {
  confirmPasswordContainer.classList.add("done");
  confirmPasswordContainer.classList.remove("active");
  heading_txt.textContent = "Sign up complete!";
  heading_txt.style.color = "#4eb82b";
});