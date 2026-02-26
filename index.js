const form = document.getElementById("form");
const input = document.getElementById("input");
const hint = document.getElementById("hint");

// Удобно для мобильной webview: сразу фокус в поле.
queueMicrotask(() => input?.focus?.());

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = String(input.value ?? "").trim();

  if (!value) {
    hint.textContent = "Введите значение, затем нажмите «Продолжить».";
    input.error = true;
    input.focus?.();
    return;
  }

  input.error = false;
  window.location.href = value;
});

input.addEventListener("input", () => {
  if (input.error) input.error = false;
  if (hint.textContent) hint.textContent = "";
});

