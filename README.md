# App de Clima Chile 🌤️

## Descripción del Proyecto

**App de Clima Chile** es una aplicación web que muestra información meteorológica de las principales ciudades de Chile. Este proyecto fue desarrollado como parte del Módulo 3 del curso de desarrollo Front-End, con énfasis en la aplicación de metodologías de organización de estilos, preprocesamiento con SASS, y el uso del framework Bootstrap 4.

### Temática

La aplicación se enfoca en proporcionar una interfaz limpia, moderna y responsiva para visualizar datos del clima de ciudades chilenas como Santiago, Valparaíso, Concepción, La Serena, Temuco y Punta Arenas.

### Estado del Proyecto

Actualmente, la aplicación muestra datos **simulados/estáticos** del clima. En futuras iteraciones, se implementará la conexión con una API real (como OpenWeatherMap) para obtener información meteorológica actualizada en tiempo real.

---

## 🎨 Metodología de Estilos: BEM

Este proyecto utiliza la metodología **BEM (Block, Element, Modifier)** para la organización y nomenclatura de clases CSS. BEM proporciona una estructura clara y mantenible que facilita el desarrollo y la colaboración.

### Ejemplos de nomenclatura BEM en el proyecto:

```css
/* Bloque */
.weather-app { }

/* Elemento */
.weather-app__header { }
.weather-app__main { }
.weather-app__footer { }

/* Bloque con elemento */
.place-card { }
.place-card__title { }
.place-card__temperature { }
.place-card__button { }

/* Modificador */
.place-card--sunny { }
.place-card--cloudy { }
.place-card--rainy { }
```

### Ventajas de usar BEM:

- **Claridad**: Los nombres de las clases describen su propósito y ubicación
- **Reutilización**: Los componentes son fáciles de reutilizar en diferentes contextos
- **Mantenibilidad**: Facilita la modificación y actualización del código
- **Escalabilidad**: Ideal para proyectos que crecen en complejidad

---

## 📁 Estructura SASS

El proyecto utiliza una arquitectura modular de SASS organizada en carpetas y archivos parciales:

```
scss/
├── base/
│   ├── _variables.scss    # Variables globales (colores, tipografía, espaciados)
│   ├── _mixins.scss        # Mixins reutilizables (hover-shadow, flex-center, etc.)
│   └── _reset.scss         # Reset y estilos base del documento
├── layout/
│   ├── _header.scss        # Estilos del header y navbar
│   ├── _footer.scss        # Estilos del footer
│   └── _layout.scss        # Estructura general de la aplicación
├── components/
│   ├── _place-card.scss    # Estilos de las tarjetas de lugares
│   └── _detail-view.scss   # Estilos de la vista de detalle
└── main.scss               # Archivo principal que importa todos los parciales
```

### Descripción de los parciales principales:

#### `/base/_variables.scss`
Define todas las variables reutilizables del proyecto:
- Paleta de colores (primarios, secundarios, estados del clima)
- Tipografía (familias, tamaños)
- Espaciados y márgenes
- Bordes, sombras y efectos
- Breakpoints responsive

#### `/base/_mixins.scss`
Contiene mixins para funcionalidades comunes:
- `hover-shadow`: Efecto de sombra al hacer hover
- `flex-center`: Centrado con flexbox
- `text-truncate`: Texto truncado con ellipsis
- `respond-to`: Media queries responsivas

#### `/layout/_header.scss` y `/layout/_footer.scss`
Estilos específicos para el header (navbar) y footer de la aplicación, incluyendo navegación y enlaces.

#### `/layout/_layout.scss`
Define la estructura general de la página, contenedores principales y el grid de tarjetas.

#### `/components/_place-card.scss`
Componente principal de las tarjetas de lugares/ciudades con:
- Estructura de la card
- Elementos internos (imagen, título, temperatura, descripción)
- Modificadores para diferentes estados del clima (soleado, nublado, lluvioso, nevado)

#### `/components/_detail-view.scss`
Estilos para la vista detallada de cada ciudad con información ampliada del clima.

---

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica del contenido
- **CSS3**: Estilos compilados desde SASS
- **SASS/SCSS**: Preprocesador CSS con variables, mixins y anidamiento
- **Bootstrap 4.6.2**: Framework CSS para layout responsivo y componentes
- **Font Awesome 6.4.0**: Iconografía para elementos visuales
- **JavaScript**: Interactividad y funcionalidad dinámica

---

## 📋 Características Principales

### Funcionalidades

✅ **Listado de lugares**: Grid responsivo con cards de 6 ciudades chilenas  
✅ **Vista de detalle**: Información ampliada del clima de cada ciudad  
✅ **Navegación**: Navbar consistente con enlaces y menú responsive  
✅ **Footer informativo**: Información del proyecto y enlaces útiles  
✅ **Diseño responsivo**: Adaptable a móviles, tablets y escritorio  
✅ **Metodología BEM**: Código CSS organizado y mantenible  
✅ **SASS modular**: Arquitectura escalable con parciales  
✅ **Componentes Bootstrap**: Grid system, navbar, cards, botones  

### Responsividad

- **Móvil (< 768px)**: Cards apiladas en una columna
- **Tablet (≥ 768px)**: 2 columnas de cards
- **Desktop (≥ 992px)**: 3 columnas de cards

---

## 🚀 Instalación y Uso

### Requisitos Previos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Compilador SASS instalado (opcional para desarrollo)

### Instalación del Compilador SASS

```bash
# En Linux/Ubuntu
sudo apt install sass

# Con npm (Node.js)
npm install -g sass

# Con yarn
yarn global add sass
```

### Compilar SASS

Para compilar los archivos SASS a CSS:

```bash
# Compilación única
sass scss/main.scss css/main.css

# Modo watch (recompila automáticamente al guardar cambios)
sass --watch scss/main.scss:css/main.css
```

### Visualizar el Proyecto

1. Clona o descarga el repositorio
2. Abre el archivo `index.html` en tu navegador
3. Navega entre las diferentes secciones y ciudades

---

## 📂 Estructura de Archivos del Proyecto

```
Leccion5Fin/
├── index.html              # Página principal (Home)
├── detalle.html            # Página de detalle de ciudad
├── css/
│   ├── main.css           # CSS compilado desde SASS
│   └── main.css.map       # Source map para debugging
├── scss/
│   ├── base/
│   │   ├── _variables.scss
│   │   ├── _mixins.scss
│   │   └── _reset.scss
│   ├── layout/
│   │   ├── _header.scss
│   │   ├── _footer.scss
│   │   └── _layout.scss
│   ├── components/
│   │   ├── _place-card.scss
│   │   └── _detail-view.scss
│   └── main.scss
├── js/
│   ├── main.js            # JavaScript para index.html
│   └── detalle.js         # JavaScript para detalle.html
├── img/                    # Carpeta para imágenes (opcional)
└── README.md              # Este archivo
```

---

## 🎯 Requisitos Cumplidos

### Funcionales
- ✅ Listado de lugares con cards mostrando clima actual
- ✅ Vista de detalle para lugar seleccionado
- ✅ Header/navbar consistente
- ✅ Footer con información del proyecto
- ✅ Diseño totalmente responsivo

### Técnicos
- ✅ Metodología BEM aplicada consistentemente
- ✅ Estructura SASS modular con carpetas y parciales
- ✅ Variables SASS para colores, tipografías y espaciados
- ✅ Mixins para funcionalidades reutilizables
- ✅ Anidamiento SASS para organización de estilos
- ✅ Bootstrap 4 integrado vía CDN
- ✅ Grid system de Bootstrap para layout responsivo
- ✅ Componentes Bootstrap (Navbar, Cards, Buttons)
- ✅ Git/GitHub con commits descriptivos
- ✅ README.md completo y actualizado

---

## 🌐 Repositorio en GitHub

**Enlace al repositorio**: [Pendiente de subir]

El repositorio incluye:
- Todo el código fuente (HTML, SCSS, CSS, JS)
- Estructura de carpetas completa
- Historial de commits con mensajes descriptivos
- Documentación actualizada

---

## 📝 Notas de Desarrollo

### Ciudades Incluidas

1. **Santiago** - Clima soleado
2. **Valparaíso** - Clima nublado
3. **Concepción** - Clima lluvioso
4. **La Serena** - Clima despejado
5. **Temuco** - Parcialmente nublado
6. **Punta Arenas** - Nevando

### Datos Mostrados

Para cada ciudad se muestran:
- Temperatura actual
- Descripción del clima
- Icono representativo
- Humedad relativa
- Velocidad del viento
- Sensación térmica (en vista detalle)
- Presión atmosférica (en vista detalle)
- Visibilidad (en vista detalle)
- Índice UV (en vista detalle)

---

## 🔮 Próximas Iteraciones

- [ ] Integración con API real de clima (OpenWeatherMap)
- [ ] Búsqueda de ciudades personalizada
- [ ] Pronóstico extendido (5-7 días)
- [ ] Gráficos de temperatura y precipitación
- [ ] Geolocalización para clima local automático
- [ ] Modo oscuro/claro
- [ ] Animaciones avanzadas
- [ ] Favoritos y guardado de ciudades

---

## 👨‍💻 Autor

**Eduardo Javier Perez Espindola**

---

## 📅 Fecha

Diciembre 2025

---

## 📄 Licencia

Este proyecto es educativo y está disponible para fines de aprendizaje.

---

## 🙏 Agradecimientos

- Bootstrap Team por el framework CSS
- Font Awesome por la biblioteca de iconos
- Lorem Picsum por las imágenes de placeholder
- Comunidad de desarrolladores por las mejores prácticas de SASS y BEM

---

**¡Gracias por revisar este proyecto! 🌤️**
