const form = document.querySelector("form[name='contact']");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value
  };

  console.log("Submitting form:", formData); // debug log

  try {
    const response = await fetch("/send", {  // ← relative path
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const result = await response.json();
    alert(result.message);

    if (result.success) form.reset();
  } catch (err) {
    console.error("Fetch error:", err);
    alert("There was an error sending your message.");
  }
});

