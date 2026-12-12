const dialog = document.querySelector(".timeline-dialog");
const dialogTitle = dialog.querySelector("#timeline-dialog-title");
const dialogImage = dialog.querySelector(".timeline-dialog-image");
const dialogDescription = dialog.querySelector(".timeline-dialog-description");
const closeButton = dialog.querySelector(".timeline-dialog-close");



document.querySelectorAll(".timeline-image-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
        const image = trigger.querySelector("img");

        dialogTitle.textContent = image.alt;

        dialogImage.src = image.src;
        dialogImage.alt = image.alt;
        
        dialogDescription.textContent = trigger.dataset.description;

        dialog.showModal();
    });
});



closeButton.addEventListener("click", () => {
    dialog.close();
});

dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
        dialog.close();
    }
});
