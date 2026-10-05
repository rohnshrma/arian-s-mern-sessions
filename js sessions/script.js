document.addEventListener("DOMContentLoaded", () => {
  document
    .getElementById("main")
    .addEventListener(
      "click",
      () =>
        (document.getElementById("main").innerText = "Bye World! Good Night")
    );
});
