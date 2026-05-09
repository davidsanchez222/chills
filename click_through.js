(async () => {
  const delay = (ms) => new Promise((r) => setTimeout(r, ms));

  while (true) {
    const slide = document.querySelector(".slide-number")?.textContent.trim();
    console.log("Current slide:", slide);

    const nextBtn = document.querySelector("#nextBtn");
    if (
      !nextBtn ||
      nextBtn.disabled ||
      nextBtn.getAttribute("aria-disabled") === "true"
    ) {
      console.log("No more next button / reached end.");
      break;
    }

    nextBtn.click();
    await delay(300); // adjust if slides load slowly
  }
})();
