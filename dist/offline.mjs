if ("serviceWorker" in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || reloaded) return;
    reloaded = true;
    window.location.reload();
  });
  navigator.serviceWorker.register("./sw.js").then(reg => {
    reg.update().catch(() => {});
  }).catch(() => {
    const status = document.querySelector("#announcer");
    if (status) status.textContent = "この環境ではオフライン閲覧を準備できませんでした。";
  });
}
