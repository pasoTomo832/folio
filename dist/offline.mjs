if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {
    const status = document.querySelector("#announcer");
    if (status) status.textContent = "この環境ではオフライン閲覧を準備できませんでした。";
  });
}
