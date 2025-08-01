# Greco UI 🎨

Una librería de componentes UI moderna y flexible basada en TailwindCSS, diseñada para proporcionar una base visual sólida y escalable para proyectos web.

## ✨ Características

- 🎯 **Componentes listos para usar** - Botones, cards, formularios y más
- 🎨 **Diseño cohesivo** - Sistema de colores y tipografía unificado
- 🚀 **Fácil integración** - Un solo archivo CSS para importar
- 📱 **Responsive** - Funciona perfecto en todos los dispositivos
- ⚡ **Optimizado** - CSS minificado y optimizado para producción
- 🔧 **Personalizable** - Basado en TailwindCSS, fácil de extender

## 🚀 Instalación Rápida

### 1. Compilar la librería

```bash
# Instalar dependencias
npm install

# Compilar en modo desarrollo (con watch)
npm run dev

# Compilar para producción (minificado)
npm run build:prod
```

### 2. Usar en tu proyecto

Simplemente importa el archivo CSS compilado en tu HTML:

```html
<link rel="stylesheet" href="path/to/greco-ui.css">
```

## 📖 Uso de Componentes

### Botones

El sistema de botones incluye múltiples variantes y tamaños:

```html
<!-- Botón principal -->
<button class="btn btn-primary">¡Transportar bienes!</button>

<!-- Botón secundario -->
<button class="btn btn-secondary">Cancelar</button>

<!-- Botón outline -->
<button class="btn btn-outline">Ver más</button>

<!-- Diferentes tamaños -->
<button class="btn btn-primary btn-sm">Pequeño</button>
<button class="btn btn-primary btn-md">Mediano</button>
<button class="btn btn-primary btn-lg">Grande</button>

<!-- Ancho completo -->
<button class="btn btn-primary btn-full">Ancho Completo</button>

<!-- Estado de carga -->
<button class="btn btn-primary btn-loading">Cargando...</button>
```

### Clases Disponibles para Botones

| Clase | Descripción |
|-------|-------------|
| `.btn` | Clase base requerida para todos los botones |
| `.btn-primary` | Estilo principal (dorado/amarillo) |
| `.btn-secondary` | Estilo secundario (blanco con borde) |
| `.btn-outline` | Botón transparente con borde |
| `.btn-sm` | Tamaño pequeño |
| `.btn-md` | Tamaño mediano (por defecto) |
| `.btn-lg` | Tamaño grande |
| `.btn-full` | Ancho completo |
| `.btn-loading` | Estado de carga con spinner |

## 🎨 Sistema de Colores

La librería utiliza una paleta de colores basada en el tema "Greco":

- **Greco 400** - Color principal de botones
- **Greco 500** - Color hover
- **Greco 600** - Color activo

## 📁 Estructura del Proyecto

```
greco-ui/
├── src/
│   ├── components/
│   │   └── buttons.css          # Estilos de botones
│   └── index.css                # Archivo principal
├── dist/
│   └── greco-ui.css             # CSS compilado
├── examples/
│   └── button.html              # Ejemplos de uso
├── tailwind.config.js           # Configuración de Tailwind
├── postcss.config.js            # Configuración de PostCSS
└── package.json
```

## 🛠️ Desarrollo

### Scripts Disponibles

```bash
# Desarrollo con watch
npm run dev

# Build para producción
npm run build:prod

# Servidor local para ejemplos
npm run serve
```

### Ver los Ejemplos

1. Ejecuta `npm run dev` para compilar el CSS
2. Ejecuta `npm run serve` para iniciar un servidor local
3. Visita `http://localhost:3000/examples/button.html`

## 🎯 Próximos Componentes

La librería está diseñada para escalar. Los próximos componentes incluirán:

- 📝 **Forms** - Inputs, selects, textareas
- 🃏 **Cards** - Tarjetas de contenido
- 🔔 **Alerts** - Mensajes de estado
- 🗂️ **Navigation** - Menús y breadcrumbs
- 📊 **Tables** - Tablas de datos
- 🎭 **Modals** - Ventanas emergentes

## 🤝 Personalización

Para personalizar los colores o estilos:

1. Modifica `tailwind.config.js` para cambiar la paleta de colores
2. Edita los archivos en `src/components/` para ajustar estilos
3. Ejecuta `npm run build:prod` para generar el CSS actualizado

## 📋 Requisitos

- Node.js 16+
- TailwindCSS 3.4+

## 📄 Licencia

MIT - Puedes usar esta librería en proyectos comerciales y personales.

---

**Greco UI v1.0.0** - Sistema de Componentes Profesional