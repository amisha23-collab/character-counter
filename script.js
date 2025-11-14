const textarea = document.getElementById("textInput");
      const totalChars = document.getElementById("totalChars");
      const remainingChars = document.getElementById("remainingChars");
      const resetBtn = document.getElementById("resetBtn");
      const copyBtn = document.getElementById("copyBtn");
      const banner = document.getElementById("banner");
      const copyMessage = document.getElementById("copyMessage");
      const maxLimit = 50;

      textarea.addEventListener("input", () => {
        const length = textarea.value.length;
        const remaining = maxLimit - length;

        totalChars.textContent = length;
        remainingChars.textContent = remaining;

        // Warning color when nearing the limit
        if (remaining <= 5 && remaining > 0) {
          remainingChars.classList.add("text-red-600", "font-bold");
        } else {
          remainingChars.classList.remove("text-red-600", "font-bold");
        }

        // Lock textarea smoothly
        if (remaining === 0) {
          textarea.classList.add("disabled");
          textarea.blur();
          banner.classList.add("show");
        } else {
          textarea.classList.remove("disabled");
          banner.classList.remove("show");
        }
      });

      // Prevent typing past limit but allow backspace
      textarea.addEventListener("keydown", (e) => {
        if (textarea.value.length >= maxLimit && e.key !== "Backspace" && e.key !== "Delete" && !e.ctrlKey) {
          e.preventDefault();
        }
      });

      // Reset
      resetBtn.addEventListener("click", () => {
        textarea.value = "";
        textarea.classList.remove("disabled");
        totalChars.textContent = 0;
        remainingChars.textContent = maxLimit;
        remainingChars.classList.remove("text-red-600", "font-bold");
        banner.classList.remove("show");
      });

      // Copy
      copyBtn.addEventListener("click", async () => {
        if (textarea.value.trim().length === 0) return;
        await navigator.clipboard.writeText(textarea.value);
        copyMessage.classList.add("show");
        setTimeout(() => {
          copyMessage.classList.remove("show");
        }, 1500);
      });
