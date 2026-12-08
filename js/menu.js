class MiMenu extends HTMLElement {
    connectedCallback(){
        this.innerHTML = `
            <nav class="navbar">
                <ul class="nav-links">
                    <li><a href="index.html">incio</a></li>
                    <li><a href="./servicios.html">Servicios</a></li>
                    <li><a href="./nosotros.html">Nosotros</a></li>
                    <li><a href="#">Contacto</a></li>
                </ul>
            </nav>
        `;
    }
}

customElements.define("mi-menu", MiMenu);