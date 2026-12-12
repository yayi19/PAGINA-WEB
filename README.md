# Asistec Electric Montoya

Sitio web estático para presentar los servicios eléctricos de Asistec Electric Montoya.

## Estructura del proyecto

- `index.html`: página de inicio.
- `servicios.html`: presentación, catálogo de servicios, pasos de atención y enlace de contacto.
- `nosotros.html`: página informativa de la empresa.
- `contacto.html`: página de contacto.
- `css/style.css`: estilos compartidos y estilos de la página de servicios, incluidos los ajustes para tabletas y móviles.
- `js/menu.js`: componente compartido de navegación.
- `js/footer.js`: componente compartido del pie de página.

## Ver el sitio en el navegador

La forma recomendada es iniciar un servidor local desde la carpeta principal del proyecto:

1. Abre la carpeta `PAGINA-WEB-main` en Visual Studio Code.
2. Abre la terminal integrada desde **Terminal > Nueva terminal**.
3. Inicia el servidor con:

   ```powershell
   py -m http.server 8000
   ```

4. En el navegador abre [http://localhost:8000/servicios.html](http://localhost:8000/servicios.html).
5. Para ver los cambios guardados, actualiza el navegador. Si no aparecen, usa `Ctrl + F5` para recargar sin caché.
6. Para detener el servidor, vuelve a la terminal y presiona `Ctrl + C`.

También puedes usar la extensión **Live Server** de Visual Studio Code: abre `servicios.html`, haz clic derecho y elige **Open with Live Server**.

> Asegúrate de ejecutar el servidor desde la carpeta que contiene `servicios.html`; así las rutas a `css/` y `js/` se resuelven correctamente.

## Apartado de servicios

La página `servicios.html` está organizada en cuatro bloques:

1. Presentación principal con acceso a contacto.
2. Catálogo con los tres servicios definidos: instalaciones residenciales, tableros eléctricos y mantenimiento preventivo.
3. Proceso de atención en tres pasos.
4. Invitación final para contactar a la empresa.

Las tarjetas y botones llevan a `contacto.html`. Los datos comerciales, como teléfono, correo, cobertura y horarios, deben confirmarse antes de publicar el sitio.
