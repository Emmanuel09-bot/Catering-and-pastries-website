function placeOrder() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const item = document.getElementById("item").value;
  const qty = document.getElementById("qty").value;

  if (name === "" || phone === "" || qty === "" || qty <= 0) {
    alert("Please fill all fields correctly");
    return;
  }

  document.getElementById("result").innerText =
    `✅ Thank you ${name}! Your order for ${qty} ${item}(s) has been received. We will contact you shortly.`;
}
