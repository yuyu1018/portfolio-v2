/** Formspreeへの送信。送信先が未設定の間は入力を無効にし、メールでの問い合わせを案内する */
export function initInquiryForm() {
  const form = document.querySelector<HTMLFormElement>("#inquiry-form");
  if (!form) return;

  const fields = form.querySelector("fieldset")!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const label = button.querySelector<HTMLElement>("[data-submit-label]")!;
  const pending = document.querySelector<HTMLElement>("#inquiry-pending");
  const status = document.querySelector<HTMLElement>("#inquiry-status")!;
  const endpoint = (form.getAttribute("action") ?? "").trim();
  const isConfigured = /^https:\/\/formspree\.io\/f\/[a-z0-9]+\/?$/i.test(endpoint);
  const errorMessage = `送信できませんでした。時間をおいてもう一度お試しいただくか、${form.dataset.contactEmail} までメールでご連絡ください。`;
  const requiredMessages: Record<string, string> = {
    name: "お名前を入力してください。",
    email: "メールアドレスを入力してください。",
    message: "ご相談内容を入力してください。",
  };
  let isSubmitting = false;

  const showStatus = (message: string, state: "sending" | "success" | "error") => {
    status.textContent = message;
    status.dataset.state = state;
  };

  if (isConfigured) {
    fields.disabled = false;
    button.disabled = false;
    form.noValidate = true;
    if (pending) pending.hidden = true;
    form.removeAttribute("aria-describedby");
  }

  form.addEventListener("input", (event) => {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    target.setCustomValidity?.("");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!isConfigured || isSubmitting) return;

    // 項目ごとに文言を設定してから、ブラウザで入力エラーを表示する。
    const inputs = fields.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[required], textarea[required]");
    for (const input of inputs) {
      let message = "";
      if (!input.value.trim()) {
        message = requiredMessages[input.name] ?? "入力してください。";
      } else if (input.validity.typeMismatch) {
        message = "メールアドレスを「name@example.com」の形式で入力してください。";
      }
      input.setCustomValidity(message);
    }
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    for (const name of ["company", "name", "email", "schedule", "message"]) {
      if (data.has(name)) data.set(name, String(data.get(name) ?? "").trim());
    }
    // 「ご相談の種類」は複数選べるので、1行にまとめて送る。
    const types = data.getAll("type").map(String);
    data.delete("type");
    if (types.length) data.set("type", types.join("、"));

    isSubmitting = true;
    fields.disabled = true;
    button.disabled = true;
    label.textContent = "送信しています…";
    form.setAttribute("aria-busy", "true");
    showStatus("送信しています…", "sending");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });

      if (!response.ok) {
        showStatus(errorMessage, "error");
        return;
      }

      form.reset();
      showStatus("ご相談を受け付けました。", "success");
      // お問い合わせページはこのイベントで、封筒が閉じて飛んでいくアニメーションを流す
      form.dispatchEvent(new CustomEvent("inquiry:sent", { bubbles: true }));
    } catch (error) {
      showStatus(
        (error as Error).name === "AbortError"
          ? "送信の確認に時間がかかっています。重複送信を避けるため、再送前にメールでご確認ください。"
          : errorMessage,
        "error",
      );
    } finally {
      window.clearTimeout(timeout);
      isSubmitting = false;
      fields.disabled = false;
      button.disabled = false;
      label.textContent = "送信する";
      form.removeAttribute("aria-busy");
    }
  });
}
