document.querySelector("#js-share-button").addEventListener("click", () => {
  document.querySelector("#js-article-footer").classList.toggle("is-sharing");
  document
    .querySelector("#js-share-button-container")
    .classList.toggle("is-sharing");
});
