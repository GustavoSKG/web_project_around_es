# Tripleten web_project_around_es

https://gustavoskg.github.io/web_project_around_es/

## Around The U.S. — Interactive Web Project

Around The U.S. is an interactive web application that allows users to handle cards from turistic places, profile editing and display images. The project is built with HTML5, CSS3 and JavaScript, implementing good structure practices, DOM manipulation and events.

## Project Description

Imagine a digital space where you can explore iconic landscapes, edit your profile and add new places to your collection, all within a minimal visual experience, clear and adaptable to any device. This project not only functions as a card gallery, also as a practical demonstration of DOM manipulation, templates implementation, events and form validation.

## What You'll Find Here

- Editable profile: An edit button opens a modal that allows changing the user's name and description ("Explorer").
- Card gallery: Six initial cards (`initialCards`) rendered dynamically from JavaScript, each with an image, title, "like" button, and delete button.
- New place: An "Add card" button opens a modal with a form to create new cards with a title and image link.
- Image modal: Clicking any image opens a popup with the enlarged image and its title as a caption.
- Like button: Toggles the visual state via the `card__like-button_is-active` class.
- Delete card: Each card can be individually removed from the DOM.
- HTML templates: Uses `<template id="cardTemplate">` to efficiently clone the card structure.


### Form validation

- **Real-time validation**: both popups (edit profile and new place) validate their inputs on every `input` event.
- **Length restrictions**:
  - `Nombre` / `Título` field: must contain **between 2 and 40 characters** (`minlength="2" maxlength="40"`).
  - `Acerca de mí` / `Enlace a la imagen` field: must contain **between 2 and 200 characters** (`minlength="2" maxlength="200"`).
- **Custom error messages**: each invalid input shows its validation message in the matching `.popup__error` span, with `.popup__input_type_error` highlighting the field in red.
- **Per-form button state**: each form independently disables/enables its own submit button based on the validity of **its** inputs.
- **Disabled button style**: when inputs are empty or invalid, the submit button keeps a **white background** with text at **20% opacity** (`rgba(0,0,0,0.2)`), a subtle border, and `cursor: not-allowed`.

### Popup UX improvements

- **Close on overlay click**: clicking anywhere on the popup backdrop (outside `.popup__content`) closes the modal. Implemented via a single `mousedown` listener on every `.popup`, checking `evt.target === evt.currentTarget`.
- **Close on Escape**: pressing `Esc` closes the currently opened popup. The `keydown` listener is attached in `openModal()` and removed in `closeModal()` to avoid listener leaks.
git sta

## Technical Features

- JavaScript organized by functionality (profile, cards, image, validation)
- DOM manipulation with `querySelector`, `cloneNode`, `prepend`, `remove`
- Event handling with `addEventListener` for clicks, `mousedown` (overlay close), `keydown` (`Esc`), and form submissions
- Template cloning to avoid duplicating HTML for cards
- Reusable modals via `openModal()` / `closeModal()` functions
- Controlled forms with `preventDefault()` and `reset()` after submission
- Native HTML5 constraint validation (`required`, `minlength`, `maxlength`) combined with `validity.valid` checks
- ES module system (`import` / `export`) for splitting validation logic into `validate.js`
- Section-based organization: variables grouped by block (profile, cards, image) for readability and maintainability

## How It Was Built

- Prebuilt base structure in HTML with a header, a main containing the profile and cards, a footer, and three popups (edit profile, new place, image).
- Defined a `<template>` for cards, with image, title, and action buttons.
- Declared the `initialCards` array with six places and their image URLs.
- Selected the necessary DOM elements using `querySelector`.
- Implemented `openModal()` and `closeModal()` functions to handle popup visibility, plus overlay-click and `Esc` closing.
- Implemented the profile edit flow: open modal → fill form with current data → validate → save changes → close modal.
- Implemented the card creation flow: clone template → set `src`, `alt`, and `textContent` → add listeners → insert with `prepend`.
- Added listeners for like, delete, and open enlarged image.
- Connected the main buttons (edit profile, add card) and each modal's close buttons.
- Initialized the gallery by iterating over `initialCards` with `forEach` and calling `renderCard()`.
- Added validation logic: `showInputError()`, `hideInputError()`, `hasInvalidInput()` (in `validate.js`), `toggleButtonState()`, and `setEventListeners()`.
- Configured inputs with `minlength`/`maxlength`/`required` to enforce length and presence restrictions directly in the HTML