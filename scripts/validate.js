const popupForms = document.querySelectorAll(".popup__form");


function showInputError(element, errorMessage) {
  const form = element.closest(".popup__form");
  const errorElement = form.querySelector(`.${element.id}-error`);
  element.classList.add("popup__input_type_error");
  errorElement.textContent = errorMessage;
  errorElement.classList.add("popup__error_visible");
}

function hideInputError(element) {
  const form = element.closest(".popup__form");
  const errorElement = form.querySelector(`.${element.id}-error`);
  element.classList.remove("popup__input_type_error");
  errorElement.classList.remove("popup__error_visible");
  errorElement.textContent = "";
}


function hasInvalidInput(inputList){
    return Array.from(inputList).some((input) => {
        return !input.validity.valid;
    });
};

function toggleButtonState(inputList, buttonElement){
    buttonElement.disabled = hasInvalidInput(inputList);
};


function setEventListeners() {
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

export {hasInvalidInput, toggleButtonState, setEventListeners,showInputError, hideInputError, popupForms};