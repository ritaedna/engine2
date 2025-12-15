const form = document.querySelector("form[name='contact']");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value
  };

  try {
    const response = await fetch("http://localhost:5000/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const result = await response.json();
    alert(result.message);

    if(result.success) form.reset();
  } catch (err) {
    console.error(err);
    alert("There was an error sending your message.");
  }
});


