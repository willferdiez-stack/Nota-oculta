# Nota Oculta

Nota Oculta es una aplicación web responsive para descubrir perfumes y guardar una colección personal de fragancias. El proyecto utiliza React y Vite para presentar un catálogo obtenido de Fragrance API a través de RapidAPI, además de filtros locales, paginación y favoritos persistentes.

## Funcionalidades

- Página de inicio con portada, mensaje principal y hasta cuatro perfumes destacados.
- Navegación adaptable con menú desplegable en dispositivos móviles.
- Catálogo completo con búsqueda por nombre, marca, familia, perfumista y contenido de la respuesta de la API.
- Filtros por familia olfativa y acceso rápido a buscar «cedro».
- Paginación local del catálogo, con 20 resultados por página.
- Vista de detalle con marca, familia, descripción e imágenes.
- Pirámide olfativa con notas de salida, corazón y fondo.
- Colección de favoritos persistida en `localStorage`.
- Estados visuales para carga, errores, ausencia de resultados y catálogo vacío.
- Interfaz responsive para escritorio, tableta y móvil.
- Accesibilidad básica mediante etiquetas, roles, texto alternativo, estados `aria` y navegación por teclado.

## Tecnologías

- React
- JavaScript y JSX
- CSS
- Vite 8
- ESLint 10
- Fragrance API mediante RapidAPI
- Git y GitHub

## Rutas disponibles

| Ruta | Página | Contenido |
| --- | --- | --- |
| `/` | Inicio | Portada y perfumes destacados |
| `/explorar` | Explorar | Búsqueda, filtros, catálogo y paginación |
| `/perfumes/:id` | Detalle | Información y notas del perfume seleccionado |
| `/coleccion` | Mi colección | Favoritos guardados en el navegador |

La vista de detalle recibe el perfume desde el estado de navegación de React Router. Si se abre una URL de detalle directamente sin datos asociados, la aplicación muestra un estado «Perfume no encontrado» y ofrece volver al catálogo.

## Puesta en marcha

### Requisitos

- Node.js
- npm

### Instalación y desarrollo

```bash
npm install
npm run dev
```

Vite mostrará en la terminal la dirección local, normalmente `http://localhost:5173`.

### Comandos disponibles

| Comando | Acción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run lint` | Ejecuta ESLint sobre el proyecto |
| `npm run preview` | Sirve localmente la compilación de producción |

## Configuración de la API

La integración se encuentra en [src/services/apiService.js]. La configuración predeterminada se lee desde [src/data/data.json] y contiene:

- Nombre del servicio.
- Clave de RapidAPI.
- Host de la API.
- URL base.
- Ruta de búsqueda.
- Cantidad de elementos solicitados por página.

El servicio realiza una petición `POST` a `/indexes/fragrances_en/search` con:

- Estado publicado.
- Orden por popularidad descendente.
- Hasta 1.000 resultados para construir el catálogo de sesión.
- Un límite de espera de 15 segundos.
- Cancelación automática al abandonar o desmontar componentes que soliciten datos.

La respuesta se adapta a un formato común con:

- `id`
- `name`
- `house`
- `family`
- `perfumers`
- `image`
- `page`
- `raw`

Los resultados se almacenan en una caché de memoria compartida por Inicio y Explorar durante la sesión.

### Seguridad de credenciales

La clave de RapidAPI debe tratarse como un secreto. La configuración actual está almacenada en [src/data/data.json](/home/borisale/bootcamp/nov/front/proyectos_grupales/Nota-oculta/src/data/data.json), por lo que puede quedar visible en el JavaScript entregado al navegador. Antes de publicar el proyecto se debe sustituir el uso directo de credenciales por un backend o un proxy seguro.

No se debe subir al repositorio una clave real nueva ni compartir capturas o registros que la expongan. Una clave comprometida debe revocarse y reemplazarse en RapidAPI.

## Favoritos y almacenamiento local

Los favoritos se gestionan mediante `FavoriteContext` y `FavoriteProvider`.

- Se comparten entre el encabezado, las tarjetas y las vistas.
- Se guardan con la clave `nota-oculta-favorites`.
- Se conservan al recargar la página.
- No requieren registro ni backend.
- Si el navegador impide acceder a `localStorage`, el hook mantiene el funcionamiento durante la sesión y evita bloquear la aplicación.

## Estructura del proyecto

```text
Nota-oculta/
├── public/
│   ├── icons.svg
│   ├── solar/
│   └── lunar/
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   ├── icons/
│   │   └── images/
│   ├── components/
│   │   ├── Destacados.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── NoteList.jsx
│   │   ├── Paginador.jsx
│   │   ├── PerfumCard.jsx
│   │   └── PerfumFilter.jsx
│   ├── context/
│   │   ├── FavoriteContext.js
│   │   └── FavoriteProvider.jsx
│   ├── data/
│   │   └── data.json
│   ├── hooks/
│   │   ├── useExplorarCatalogo.js
│   │   └── useLocalStorage.js
│   ├── pages/
│   │   ├── Coleccion.jsx
│   │   ├── Explorar.jsx
│   │   ├── Inicio.jsx
│   │   ├── PerfumDetail.jsx
│   │   └── PerfumDetailPage.jsx
│   ├── services/
│   │   └── apiService.js
│   ├── App.jsx
│   ├── main.jsx
│   └── router.jsx
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

## Componentes principales

- `App`: composición general con cabecera, salida de rutas y pie de página.
- `Header`: navegación principal, menú móvil y estado visual de favoritos.
- `Inicio`: portada y carga de perfumes destacados.
- `Destacados`: muestra hasta cuatro perfumes.
- `Explorar`: búsqueda, familias, catálogo paginado y mensajes de estado.
- `PerfumCard`: resumen visual de cada perfume y botón de favoritos.
- `PerfumDetail`: detalle completo y notas olfativas.
- `Coleccion`: lista los favoritos o muestra el estado vacío.
- `PerfumFilter`: formulario de búsqueda y selector de familia.
- `Paginador`: navegación entre páginas.
- `Footer`: marca, enlaces informativos y formulario de suscripción.
- `FavoriteProvider`: contexto compartido para los favoritos.

## Hooks personalizados

### `useExplorarCatalogo`

Centraliza la carga y el filtrado del catálogo:

- Carga la caché común de perfumes.
- Gestiona búsqueda y familia seleccionada.
- Genera la lista de familias disponibles.
- Filtra por nombre, marca, familia, perfumista y datos originales.
- Calcula páginas y resultados visibles.

### `useLocalStorage`

Lee y guarda un valor en `localStorage` mediante `useState` y `useEffect`. Si el JSON almacenado no es válido o el navegador bloquea el acceso, vuelve al valor inicial.

## Diseño y recursos

La identidad visual combina dos variantes de marca, Solar y Lunar. Los recursos incluyen imagotipos, isotipos y favicons en `public/` y `src/assets/images/`.

Las fuentes incluidas son Allura, DM Sans y Plus Jakarta Sans. Sus archivos de licencia SIL Open Font License 1.1 se conservan dentro de las carpetas correspondientes.

Las imágenes de perfumes proceden de los datos de Fragrance API. Antes de publicar o redistribuir el proyecto conviene revisar las condiciones de uso y los permisos de las imágenes. Los corazones y elementos visuales proceden del diseño del equipo.

## Estado actual y limitaciones

- El detalle funciona mediante el estado de navegación enviado desde las tarjetas.
- Las recargas directas de `/perfumes/:id` pueden mostrar «Perfume no encontrado», ya que no existe actualmente una consulta individual a la API.
- El formulario de suscripción del pie de página está deshabilitado y no realiza una solicitud ni registra correos.
- Algunos enlaces informativos del pie de página son texto estático, no enlaces a rutas implementadas.
- La disponibilidad del catálogo depende de la respuesta de RapidAPI y de la validez de sus credenciales.

## Validación

Comprueba los cambios con:

```bash
npm run lint
npm run build
```

## Documentación adicional

[MEMORIA.md](/home/borisale/bootcamp/nov/front/proyectos_grupales/Nota-oculta/MEMORIA.md) recoge el contexto académico y el desarrollo histórico del proyecto. Puede contener información anterior a algunas funcionalidades actuales, por lo que este README describe el estado observado en el código.

## Licencia

El equipo ha reservado los derechos sobre sus aportaciones al proyecto. No se autoriza a terceros a usar, modificar ni distribuir el código propio de Nota Oculta ni a utilizarlo con fines comerciales sin permiso expreso de sus titulares.

El repositorio todavía no incluye un archivo `LICENSE`. Las condiciones finales deberán acordarse con los integrantes del equipo.

Las fuentes y los recursos de terceros mantienen sus licencias y condiciones correspondientes.
