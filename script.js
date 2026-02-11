function startDownload(button) {
  const url = button.getAttribute("data-report-url");
  if (!url) {
    console.error("Manca data-report-url sul bottone!");
    return;
  }

  // prendo la barra solo dentro la stessa download-action 
  const container = button.closest(".download-action");
  const progressContainer = container.querySelector(".download-progress");
  const progressBar = container.querySelector(".download-progress-bar");

  // forzatura contanire barra
  progressContainer.classList.remove("d-none");
  progressContainer.style.background = " rgba(255,255,255,0.92)"
  progressContainer.style.height = "14px";
  progressContainer.style.borderRadius = "6px";
  progressContainer.style.overflow = "hidden";
  progressContainer.style.marginTop = "30px";
  progressContainer.style.height = "14px";
  
  

  // forzatura stile barra 
  progressBar.style.height = "100%";
  progressBar.style.width = "50px";
  progressBar.style.background = "linear-gradient(90deg, #0d6efd, #3b82f6)";
  progressBar.style.borderRadius = "999px";
  progressBar.style.transition = "width 0.4s ease";
  progressBar.style.background = "blue"; 
  progressBar.style.width = "50px";

  // disabilita il bottone
  const oldText = button.textContent;
  button.disabled = true;
  button.textContent = "Download in corso...";

  let progress = 0;

  const interval = setInterval(() => {
    progress = Math.min(progress + 4, 100);
    progressBar.style.width = progress + "%";

    if (progress >= 100) {
      clearInterval(interval);

      //avvio download
      window.open(url, "_blank");

      button.textContent = "Download completato";

      // reset finale
      setTimeout(() => {
        progressContainer.classList.add("d-none");
        progressBar.style.width = "0%";
        button.disabled = false;
        button.textContent = oldText;
      }, 800);
    }
  }, 60);
}