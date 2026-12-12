class MiMenu extends HTMLElement {
    connectedCallback(){
        this.innerHTML = `
            <header class="header">
                <nav class="navbar">
                    <ul class="nav-links">
                        <li><a href="index.html">Inicio</a></li>
                        <li><a href="servicios.html">Servicios</a></li>
                        <li><a href="nosotros.html">Nosotros</a></li>
                        <li><a href="contacto.html">Contacto</a></li>
                    </ul>
                </nav>
            </header>
        `;
    }
}

customElements.define("mi-menu", MiMenu);