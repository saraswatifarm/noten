
document.addEventListener("DOMContentLoaded", function () {
  console.log("農天アプリが起動しました");

  const message = document.getElementById("weather-message");

  if (message) {
    message.textContent = "農天へようこそ！";
  }
});
