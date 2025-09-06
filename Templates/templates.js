class MyFooter extends HTMLElement{
    connectedCallback(){
        this.innerHTML = `
            <footer class="bg-dark text-light pt-5 pb-3 mt-5">
                <div class="container">
                    <div class="row">
                    <div class="col-md-4 mb-4">
                        <h5 class="fw-bold text-success">Alimora</h5>
                        <p class="small text-light">
                        Tu supermercado online de confianza. Productos frescos, calidad garantizada y envíos rápidos en todo el país.
                        </p>
                    </div>
                    <div class="col-md-4 mb-4">
                        <h6 class="fw-bold">Categorias</h6>
                        <ul class="list-unstyled">
                        <li><a href="Abarrotes.html" class="text-decoration-none text-light">Abarrotes</a></li>
                        <li><a href="Higiene.html" class="text-decoration-none text-light">Higiene</a></li>
                        <li><a href="Cosmeticos.html" class="text-decoration-none text-light">Cosmeticos</a></li>
                        <li><a href="Farmacia.html" class="text-decoration-none text-light">Farmacia</a></li>
                        </ul>
                    </div>
                    <div class="col-md-4 mb-4">
                        <h6 class="fw-bold">Contáctanos</h6>
                        <p class="small mb-1"><i class="bi bi-geo-alt-fill text-success"></i> Lima, Perú</p>
                        <p class="small mb-1"><i class="bi bi-telephone-fill text-success"></i> +51 999 999 999</p>
                        <p class="small mb-3"><i class="bi bi-envelope-fill text-success"></i> soporte@supermarket.com</p>

                        <!-- Redes Sociales -->
                        <div>
                        <a href="#" class="text-light me-3"><i class="bi bi-facebook fs-5"></i></a>
                        <a href="#" class="text-light me-3"><i class="bi bi-instagram fs-5"></i></a>
                        <a href="#" class="text-light me-3"><i class="bi bi-twitter-x fs-5"></i></a>
                        <a href="#" class="text-light"><i class="bi bi-whatsapp fs-5"></i></a>
                        </div>
                    </div>
                    </div>

                    <hr class="border-secondary">
                    <div class="text-center small text-light">
                    &copy; 2025 Alimora S.A.C. Todos los derechos reservados.
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('my-footer', MyFooter)

class MyNavBar extends HTMLElement{
    connectedCallback(){
        this.innerHTML = `
        <nav class="navbar navbar-expand-lg navbar-dark bg-success shadow-sm">
            <div class="container">
                <a class="navbar-brand fw-bold" href="index.html">Alimora</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item"><a class="nav-link" href="abarrotes.html">Abarrotes</a></li>
                    <li class="nav-item"><a class="nav-link" href="higiene.html">Higiene</a></li>
                    <li class="nav-item"><a class="nav-link" href="cosmeticos.html">Cosmeticos</a></li>
                    <li class="nav-item"><a class="nav-link" href="farmacia.html">Farmacia</a></li>
                    <li class="nav-item"><a class="nav-link" href="cart.html">🛒 Carrito</a></li>
                </ul>
                </div>
            </div>
        </nav>
        `;
    }
}

customElements.define('my-navbar', MyNavBar)