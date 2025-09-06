
(function () {
  'use strict'
  var form = document.getElementById('formPago');
  form.addEventListener('submit', function (event) {
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    } else {
      event.preventDefault();
      window.location.href = "tenkiu.html";
    }
    form.classList.add('was-validated');
  }, false);
})();