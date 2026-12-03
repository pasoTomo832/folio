if ("serviceWorker" in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || reloading) return;
    reloading = true;
    window.location.reload();
  });

  function showUpdateBanner(worker) {
    if (!worker || document.querySelector("#sw-update-bar")) return;
    const bar = document.createElement("div");
    bar.id = "sw-update-bar";
    bar.className = "sw-update-bar";
    bar.setAttribute("role", "status");
    bar.innerHTML = '<span>新しい版の Folio が準備できました</span><button type="button" class="button primary" data-sw-apply>今すぐ更新</button><button type="button" class="flat compact" data-sw-dismiss>あとで</button>';
    bar.addEventListener("click", e => {
      if (e.target.closest("[data-sw-apply]")) worker.postMessage({ type: "SKIP_WAITING" });
      if (e.target.closest("[data-sw-dismiss]")) bar.remove();
    });
    document.body.append(bar);
  }

  navigator.serviceWorker.register("./sw.js").then(reg => {
    if (reg.waiting && navigator.serviceWorker.controller) showUpdateBanner(reg.waiting);
    reg.addEventListener("updatefound", () => {
      const installing = reg.installing;
      if (!installing) return;
      installing.addEventListener("statechange", () => {
        if (installing.state === "installed" && navigator.serviceWorker.controller) {
          showUpdateBanner(installing);
        }
      });
    });
    reg.update().catch(() => {});
  }).catch(() => {
    const status = document.querySelector("#announcer");
    if (status) status.textContent = "この環境ではオフライン閲覧を準備できませんでした。";
  });
}
