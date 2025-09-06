(function () {
  'use strict'
  var form = document.getElementById('formFacturacion');
  form.addEventListener('submit', function (event) {
    if (!form.checkValidity()) {
      event.preventDefault()
      event.stopPropagation()
    } else {
      event.preventDefault(); // Evita reload
      window.location.href = "checkout-pago.html"; // Redirección solo si es válido
    }
    form.classList.add('was-validated')
  }, false)
})();

