function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const gender = document.querySelector('input[name="gender"]:checked');
  const services = document.querySelectorAll('input[name="service"]:checked');
  const country = document.getElementById("country").value;
  const message = document.getElementById("message").value.trim();

  if (name === "") {
    alert("Please enter your name.");
    return false;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address.");
    return false;
  }

  if (!gender) {
    alert("Please select your gender.");
    return false;
  }

  if (services.length === 0) {
    alert("Please select at least one service.");
    return false;
  }

  if (country === "") {
    alert("Please select your country.");
    return false;
  }

  if (message.length < 10) {
    alert("Message should be at least 10 characters long.");
    return false;
  }

  alert("Form submitted successfully!");
  return true;
}
