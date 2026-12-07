const planMessage = document.querySelector("#plan-message");
const planButtons = document.querySelectorAll("[data-plan]");

planButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const plan = button.dataset.plan;
    planMessage.textContent = `${plan} plan selected. Thanks for choosing WebMyApp!`;
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
