import {setEventListeners} from "./validate.js";

const initialCards = [
    {
        name: "Valle de Yosemite",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg"
    },

    {
        name: "Lago Louise",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg"
    },

    {
        name: "Montañas Calvas",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg"
    },

    {
        name: "Latemar",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg"
    },

    {
        name: "Parque Nacional de la Vanoise" ,
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg"

    },

    {
        name: "Lago di Braies",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg"
    },
];


const profileEditButton = document.querySelector(".profile__edit-button");
const editPopUpModal = document.querySelector("#edit-popup");
const popupCloseButton = editPopUpModal.querySelector(".popup__close");
const profileAddCardButton = document.querySelector(".profile__add-button");
const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");    
// Add new cards
const addNewCardModal = document.querySelector("#new-card-popup");
const popupCardCloseButton = addNewCardModal.querySelector(".popup__close");
const cardsTemplate = document.querySelector("#cardTemplate").content.querySelector(".card");
const cardsContainer = document.querySelector(".cards__list");
//Image pop up
const openImageModal = document.querySelector("#image-popup");
const closeImageModalButton = openImageModal.querySelector(".popup__close");
const imageCaptionPopup = openImageModal.querySelector(".popup__caption");
const imageDisplayPopup = openImageModal.querySelector(".popup__image");
// input profile
let nameInput = editPopUpModal.querySelector(".popup__input_type_name");
let jobInput = editPopUpModal.querySelector(".popup__input_type_description");
let formElement = editPopUpModal.querySelector("#edit-profile-form");
//input new cards
let cardNameInput = addNewCardModal.querySelector(".popup__input_type_card-name");
let cardImageUrlInput = addNewCardModal.querySelector(".popup__input_type_url");
const cardFormElement = addNewCardModal.querySelector("#new-card-form");
// popup 
const popupForms = document.querySelectorAll(".popup__form");
const popups = document.querySelectorAll(".popup");


//Popup functions

function openModal(popup){   
    popup.classList.add("popup_is-opened");
};

function closeModal(popup){
    popup.classList.remove("popup_is-opened");
};

//Profile Edit Functions

function fillProfileForm(){
    
    nameInput.value = profileTitle.textContent;
    jobInput.value = profileDescription.textContent;
};

function handleOpenEditModal(evt){
    evt.preventDefault();
    fillProfileForm();
    openModal(editPopUpModal);
};

function handleProfileFormSubmit(evt){
    evt.preventDefault();
    const nameValue = nameInput.value;
    const jobValue = jobInput.value;
    profileTitle.textContent = nameValue,
    profileDescription.textContent = jobValue;
    closeModal(editPopUpModal);
};

profileEditButton.addEventListener("click", handleOpenEditModal);
popupCloseButton.addEventListener("click", () => closeModal(editPopUpModal));
formElement.addEventListener('submit', handleProfileFormSubmit);

//Add New Card Functions

function getCardElement(name, link){
    const cardElement = cardsTemplate.cloneNode(true);
    const cardTitle = cardElement.querySelector(".card__title");
    const cardImage = cardElement.querySelector(".card__image");
    const cardLikeButton = cardElement.querySelector(".card__like-button");
    const cardDeleteButton = cardElement.querySelector(".card__delete-button");
    cardImage.src = link;
    cardImage.alt = name;
    cardTitle.textContent = name;        
    cardLikeButton.addEventListener("click", () => {
        cardLikeButton.classList.toggle("card__like-button_is-active");
    });
    cardDeleteButton.addEventListener("click", () => {
        cardElement.remove();
    });
    cardImage.addEventListener("click", () => {
        imageCaptionPopup.textContent = name;
        imageDisplayPopup.src = link;
        imageDisplayPopup.alt = name;
        openModal(openImageModal);
    });
    return cardElement;
};

function renderCard(name, link, container){
    const cardElement = getCardElement(name, link);
    container.prepend(cardElement);
    }; 

initialCards.forEach((card) => {
    renderCard(card.name, card.link, cardsContainer);
});

function handleAddCardModal(evt){
    evt.preventDefault();
    cardFormElement.reset();
    const inputs = cardFormElement.querySelectorAll(".popup__input");
    const button = cardFormElement.querySelector(".popup__button");
    toggleButtonState(inputs, button);
    openModal(addNewCardModal);
};

function handleCardFormSubmit(evt) {
    evt.preventDefault();
    const nameValue = cardNameInput.value;
    const linkValue = cardImageUrlInput.value;   
    
    renderCard(nameValue, linkValue, cardsContainer);
    closeModal(addNewCardModal);
    evt.target.reset(); 
};

closeImageModalButton.addEventListener("click", () => closeModal(openImageModal));
profileAddCardButton.addEventListener("click", handleAddCardModal);
popupCardCloseButton.addEventListener("click", () => closeModal(addNewCardModal));
cardFormElement.addEventListener('submit', handleCardFormSubmit);

//Input vallidation functions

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

function hasInvalidInput(inputList) {
  return Array.from(inputList).some((input) => {
    return !input.validity.valid;
  });
}

function toggleButtonState(inputList, buttonElement) {
  buttonElement.disabled = hasInvalidInput(inputList);
}

setEventListeners(popupForms, {
  showInputError,
  hideInputError,
  toggleButtonState,
});

// Click outside functions

function handleOverlayClick(evt){
    if(evt.target === evt.currentTarget){
        closeModal(evt.currentTarget);
    }
};

popups.forEach((popup) => {
  popup.addEventListener("mousedown", handleOverlayClick);
});
    
// Esc function

function handleEscClose(evt){
    if(evt.key === "Escape"){
        const openedPopup = document.querySelector(".popup_is-opened");
        if(openedPopup) {
            closeModal(openedPopup);
        }
    }
};

document.addEventListener("keydown", handleEscClose);