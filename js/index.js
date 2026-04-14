function validate() {
  try {
    let balanceInput = document.getElementById("balance");
    let withdrawInput = document.getElementById("withdraw");

    let balance = Number(balanceInput.value);
    let withdraw = Number(withdrawInput.value);

    if (balanceInput.value === "" || withdrawInput.value === "") {
      throw new Error("Campos vacíos");
    }

    let status;

    if (balance < 0) {
      status = "blocked";
    } else if (withdraw > balance) {
      status = "denied";
    } else {
      status = "approved";
    }

    document.getElementById("result").innerText =
      status === "approved"
        ? "Transacción aprobada"
        : status === "denied"
        ? " Fondos insuficientes"
        : " Cuenta bloqueada";

  } catch (error) {
    document.getElementById("result").innerText =
      "Error: " + error.message;
  }
}
