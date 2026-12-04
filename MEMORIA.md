# Memoria del proyecto grupal: Nota Oculta

## 1. Presentación del proyecto

Nota Oculta es una aplicación web de perfumes desarrollada en grupo con React. Su objetivo es facilitar el descubrimiento de fragancias y permitir que cada persona guarde las que le interesan en una colección de favoritos.

La aplicación está en desarrollo. En esta memoria se describe el estado actual del proyecto, diferenciando las funcionalidades ya implementadas de las que quedan pendientes.

## 2. Objetivos

- Mostrar información de perfumes obtenida de una API externa.
- Presentar una selección de perfumes en la página de inicio.
- Permitir añadir y quitar perfumes de favoritos y conservar la selección al recargar la página.
- Adaptar la interfaz a ordenadores, tabletas y móviles.
- Organizar la aplicación en componentes reutilizables con responsabilidades diferenciadas.

## 3. Tecnologías y herramientas

- **React**: creación de la interfaz mediante componentes funcionales.
- **JavaScript y JSX**: programación de la lógica y estructura de los componentes.
- **CSS**: estilos, adaptación a diferentes pantallas y estados visuales.
- **Vite**: servidor de desarrollo y compilación del proyecto.
- **Fragrance API mediante RapidAPI**: obtención de información de perfumes.
- **Git y GitHub**: control de versiones y trabajo en ramas.
- **Figma**: referencia para el diseño de la interfaz.

## 4. Funcionamiento actual

### Página de inicio y navegación

La portada presenta la identidad visual de Nota Oculta, el mensaje «Descubre tu esencia» y una sección de perfumes destacados. La cabecera incluye el logotipo, accesos a explorar perfumes y a la colección, y un menú desplegable para móviles. La indicación «Perfumes Destacados» desplaza la página hasta esa sección; el desplazamiento es suave cuando el navegador no tiene activada la preferencia de movimiento reducido.

La portada, la cabecera y el pie de página están adaptados a distintos tamaños de pantalla. Actualmente algunos accesos, como «Explorar perfumes» y «Mi colección», están visibles, pero sus páginas o destinos completos todavía están pendientes de integración.

### Perfumes destacados

La página de inicio solicita perfumes a la API. Una vez recibidos los datos, la sección muestra hasta cuatro tarjetas con imagen, marca, nombre y, cuando la información está disponible, notas olfativas y familia. Las tarjetas mantienen un tamaño uniforme y se distribuyen en cuatro columnas en escritorio, dos en tabletas y una en móviles.

Durante la consulta se muestra un mensaje de carga. Si se produce un error o no hay resultados, se informa en la sección. El botón «Descubrir perfume» está preparado para conectar la futura vista de detalle y permanece deshabilitado hasta que se incorpore esa funcionalidad.

Por ahora se muestran los primeros cuatro resultados de la consulta general; todavía falta seleccionar los cuatro perfumes concretos del diseño de Figma.

### Favoritos

Cada tarjeta dispone de un botón con un corazón para añadir o quitar ese perfume de la colección. El icono cambia según su estado, y el corazón de la cabecera indica si hay algún perfume guardado. La colección se mantiene al recargar la página gracias a `localStorage`.

La vista donde se mostrará la colección completa está pendiente; actualmente ya existe el estado compartido de favoritos y su persistencia en el navegador.

## 5. Cumplimiento de los requisitos

### 5.1. Uso de una API

El proyecto consulta **Fragrance API**, disponible a través de RapidAPI. La función `fetchPerfumes`, ubicada en `src/services/apiService.js`, realiza una petición `POST` con `fetch`. La búsqueda acepta un texto y un límite de resultados, configurado por defecto en 20; la sección de destacados presenta como máximo cuatro de los resultados recibidos.

El servicio adapta los datos obtenidos para que las tarjetas trabajen con un formato común. También comprueba la respuesta y devuelve un error cuando la petición falla. La petición tiene un límite de espera de 15 segundos y se puede cancelar al abandonar el componente.

La búsqueda parametrizada está preparada en el servicio; la página de búsqueda aún está pendiente de integración. La disponibilidad de los datos depende de la respuesta de la API y de su configuración.

### 5.2. Uso de hooks

Se utilizan los siguientes hooks de React:

- **`useState`**: en `Inicio` guarda la lista de perfumes, el estado de carga y los errores; en `Header` controla la apertura del menú móvil.
- **`useEffect`**: en `Inicio` inicia la consulta a la API al montar el componente y cancela la petición al desmontarlo. También se usa en el hook de almacenamiento para guardar cambios.
- **`useContext`**: permite que la cabecera y las tarjetas accedan a la colección de favoritos compartida.
- **`useLocalStorage`**: hook personalizado que combina `useState` y `useEffect` para leer y guardar datos en el navegador.

### 5.3. Uso de localStorage

El hook `useLocalStorage`, en `src/hooks/useLocalStorage.js`, guarda la colección de favoritos en el navegador con la clave `nota-oculta-favorites`. Al volver a cargar la aplicación, recupera los datos almacenados. Si el navegador no permite acceder al almacenamiento, los favoritos pueden seguir utilizándose durante la sesión, aunque no se garantiza su conservación tras recargar.

### 5.4. Componentes funcionales

La aplicación supera el mínimo de cinco componentes funcionales:

| Componente | Responsabilidad |
| --- | --- |
| `App` | Organiza la cabecera, la página de inicio y el pie. |
| `Header` | Muestra la navegación, el menú móvil y el estado general de la colección. |
| `Inicio` | Presenta la portada y gestiona la consulta, la carga y los errores de los perfumes. |
| `Destacados` | Presenta la sección de destacados y distribuye hasta cuatro tarjetas. |
| `PerfumCard` | Muestra los datos de un perfume y permite añadirlo o quitarlo de favoritos. |
| `Footer` | Muestra la información y los enlaces del pie de página. |
| `FavoriteProvider` | Comparte el estado y las operaciones de favoritos con los componentes que lo necesitan. |

## 6. Organización del proyecto

```text
src/
├── assets/       # Imágenes, iconos y fuentes
├── components/   # Componentes de interfaz y sus estilos
├── context/      # Contexto y proveedor de favoritos
├── data/         # Configuración de la API
├── hooks/        # Hook personalizado para localStorage
├── pages/        # Página de inicio
├── services/     # Consulta y adaptación de datos de la API
├── App.jsx       # Composición principal
├── main.jsx      # Punto de entrada y proveedor de favoritos
└── index.css     # Estilos generales y variables
```

Esta separación distingue la presentación, la consulta de datos y el estado compartido. La función de búsqueda se encuentra en un servicio para poder reutilizarla en otras páginas.

## 7. Puesta en marcha

Con Node.js y npm instalados, desde la carpeta del proyecto:

```bash
npm install
npm run dev
```

La terminal mostrará la dirección local en la que se puede abrir la aplicación. La consulta de perfumes requiere que la configuración de la API sea válida. La configuración actual se lee desde `src/data/data.json`; antes de publicar la aplicación será necesario revisar cómo se gestionan las credenciales para evitar exponerlas en el código distribuido al navegador.

Para compilar el proyecto y comprobar el código se pueden usar:

```bash
npm run build
npm run lint
```

## 8. Comprobaciones realizadas

Durante el desarrollo se comprobó la visualización de los destacados en escritorio, tableta y móvil, la adición y eliminación de favoritos, la actualización del corazón de la cabecera y la persistencia tras recargar. Algunas pruebas se realizaron en navegador con datos simulados; también se observó en la aplicación la carga de perfumes de la API.

La compilación del proyecto y la comprobación de ESLint sobre `src` se completaron correctamente. En la última comprobación, `npm run lint` para todo el proyecto mostraba dos errores en `vite.config.js`, pendientes de revisión.

## 9. Trabajo pendiente

- Desarrollar e integrar la página de búsqueda y el catálogo.
- Integrar la vista de colección con los favoritos ya guardados.
- Conectar el botón «Descubrir perfume» con la futura ficha de detalle.
- Revisar la configuración de credenciales de la API antes de publicar.

## 10. Conclusión

En el estado actual, Nota Oculta cuenta con una página de inicio adaptable, consulta datos de una API y permite guardar favoritos. El proyecto aplica componentes funcionales, hooks, contexto y almacenamiento local, y deja preparada la base para integrar las páginas que el equipo continúa desarrollando.

## 11. Recursos y referencias

### Documentación y herramientas

- [Documentación de React](https://react.dev/): componentes, hooks, contexto y efectos.
- [Documentación de Vite](https://vite.dev/guide/): ejecución y compilación del proyecto.
- [MDN: Fetch API](https://developer.mozilla.org/es/docs/Web/API/Fetch_API): consultas HTTP desde JavaScript.
- [MDN: localStorage](https://developer.mozilla.org/es/docs/Web/API/Window/localStorage): almacenamiento de datos en el navegador.
- [RapidAPI](https://rapidapi.com/): plataforma a través de la que se consulta Fragrance API.
- PDF de teoría de React facilitado en clase: material de apoyo para el desarrollo.
- Diseño del equipo en Figma: referencia visual para la interfaz y los iconos.

### Fuentes, imágenes e iconos

- **Allura**, de The Allura Project Authors; **Plus Jakarta Sans**, de The Plus Jakarta Sans Project Authors; y **DM Sans**, de The DM Sans Project Authors. Las tres familias están incluidas en `src/assets/fonts` bajo la licencia SIL Open Font License 1.1. Se conservan sus archivos `OFL.txt`; Allura y Plus Jakarta Sans se usan en los estilos actuales, mientras que DM Sans está incluida en los recursos.
- **Imágenes de perfumes**: proceden de los datos proporcionados por Fragrance API. Su disponibilidad y condiciones de uso deben revisarse antes de publicar o redistribuirlas.
- **Imagen de portada, otras imágenes, logotipos e iconos**: se encuentran en `src/assets`. El equipo debe completar su procedencia y autoría y verificar los permisos de uso; los corazones se han exportado desde el Figma del proyecto.

## 12. Licencia del proyecto

El equipo ha decidido **reservar los derechos sobre sus aportaciones al proyecto**. No se autoriza a personas ajenas al equipo a usar, modificar ni distribuir el código propio de Nota Oculta, ni a utilizarlo con fines comerciales, salvo que obtengan permiso expreso de los titulares de los derechos.

El repositorio todavía no incluye un archivo `LICENSE` que recoja estas condiciones. Queda pendiente redactarlo con los integrantes del equipo e identificar a los titulares y el alcance de la autorización.

Estas condiciones se refieren a las aportaciones propias del equipo. Las fuentes y otros recursos de terceros conservan sus propias licencias y condiciones de uso; el equipo debe respetarlas y verificar los permisos necesarios para las imágenes y los datos de la API.
