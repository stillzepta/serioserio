(() => {
  const installLogo = () => {
    document.querySelectorAll("serio-nav").forEach((element) => {
      const logo = element.shadowRoot?.querySelector(".logo");
      if (!logo || logo.querySelector("[data-serio-logo]")) return;

      const image = document.createElement("img");
      image.src = "/logo-mark.png";
      image.alt = "";
      image.width = 34;
      image.height = 34;
      image.dataset.serioLogo = "";
      logo.replaceChildren(image, document.createTextNode("Serio Social"));
    });
  };

  if (customElements.get("serio-nav")) {
    installLogo();
  } else {
    customElements.whenDefined("serio-nav").then(installLogo);
  }
})();
