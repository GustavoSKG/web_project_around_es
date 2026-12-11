function setEventListeners(popupForms,{
  showInputError,
  hideInputError,
  toggleButtonState,
}) {
  popupForms.forEach((form) => {
    const inputs = form.querySelectorAll(".popup__input");
    const button = form.querySelector(".popup__button");

    inputs.forEach((input) => {
      input.addEventListener("input", () => {
        if (!input.validity.valid) {
          showInputError(input, input.validationMessage);
        } else {
          hideInputError(input);
        }
        toggleButtonState(inputs, button);
      });
    });
  });
}

export { setEventListeners };