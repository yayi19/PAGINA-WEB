class MiFooter extends HTMLElement {
    connectedCallback() {
        const anioActual = new Date().getFullYear();

        this.innerHTML = `
            <footer class="footer">
                <div class="footer-contenedor">
                    <div class="footer-col">
                        <a href="index.html" class="logo">Asistec Electric <span>Montoya</span></a>
                        <p class="footer-desc">
                            Soluciones eléctricas seguras y confiables para hogares, comercios e industria.
                        </p>
                    </div>


                    <div class="footer-col">
                        <h3>Contacto</h3>
                        <ul>
                            <li>Tel: <a href="tel:+573000000000">+57 300 000 0000</a></li>
                            <li>Email: <a href="mailto:contacto@asistecelectric.com">contacto@asistecelectric.com</a></li>
                            <li>Horario: Lun - Sáb, 8:00 AM - 6:00 PM</li>
                        </ul>
                    </div>
                </div>

                <div class="footer-bottom">
                    <p>&copy; ${anioActual} Asistec Electric Montoya. Todos los derechos reservados.</p>
                </div>
            </footer>
        `;
    }
}

customElements.define("mi-footer", MiFooter);