document.querySelector(".site-nav").addEventListener("click", function (event) {
  if (event.detail > 0 && event.target instanceof HTMLAnchorElement) {
    event.target.blur();
  }
});
