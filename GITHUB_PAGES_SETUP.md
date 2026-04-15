# Kunert Fishing v2 - Configuración para GitHub Pages

## Descripción

Este proyecto es una versión modernizada de Kunert Fishing usando **Vite** con componentes reutilizables y secciones organizadas (Inicio, Iscas, Torneos). El proyecto está listo para ser desplegado en GitHub Pages.

## Estructura del Proyecto

```
kunertfishing_v2/
├── client/
│   ├── public/
│   │   ├── img/              # Imágenes de productos
│   │   ├── productos.json    # Datos de productos
│   │   └── logo_kunert.png   # Logo
│   ├── src/
│   │   ├── components/       # Componentes reutilizables
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── ProductCard.tsx
│   │   │   └── ImageModal.tsx
│   │   ├── pages/            # Secciones principales
│   │   │   ├── Inicio.tsx
│   │   │   ├── Iscas.tsx
│   │   │   └── Torneos.tsx
│   │   ├── App.tsx           # Componente principal
│   │   ├── index.css         # Estilos personalizados
│   │   └── main.tsx          # Punto de entrada
│   └── index.html
├── package.json
└── vite.config.ts
```

## Instalación Local

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/kunertfishing_v2.git
   cd kunertfishing_v2
   ```

2. **Instalar dependencias**
   ```bash
   pnpm install
   ```

3. **Ejecutar servidor de desarrollo**
   ```bash
   pnpm dev
   ```

4. **Compilar para producción**
   ```bash
   pnpm build
   ```

## Despliegue en GitHub Pages

### Opción 1: Usando GitHub Actions (Recomendado)

1. **Crear archivo de workflow**
   
   Crea el archivo `.github/workflows/deploy.yml`:

   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [main]

   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         
         - name: Setup Node.js
           uses: actions/setup-node@v3
           with:
             node-version: '20'
         
         - name: Install pnpm
           uses: pnpm/action-setup@v2
           with:
             version: 10
         
         - name: Install dependencies
           run: pnpm install
         
         - name: Build
           run: pnpm build
         
         - name: Deploy to GitHub Pages
           uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist/public
   ```

2. **Configurar GitHub Pages**
   - Ve a Settings → Pages
   - En "Source", selecciona "Deploy from a branch"
   - Selecciona rama `gh-pages` y carpeta `/ (root)`

3. **Push a main**
   ```bash
   git add .
   git commit -m "Setup GitHub Pages deployment"
   git push origin main
   ```

### Opción 2: Despliegue Manual

1. **Compilar el proyecto**
   ```bash
   pnpm build
   ```

2. **Crear rama gh-pages**
   ```bash
   git checkout --orphan gh-pages
   git rm -rf .
   cp -r dist/public/* .
   git add .
   git commit -m "Deploy to GitHub Pages"
   git push origin gh-pages
   ```

## Características

✅ **Componentes Reutilizables**
- Header con navegación
- Footer
- ProductCard para mostrar iscas
- ImageModal para visualizar imágenes

✅ **Secciones Organizadas**
- **Inicio**: Hero section con estadísticas
- **Iscas**: Catálogo de productos con grid de 4 columnas
- **Torneos**: Página para eventos futuros

✅ **Integración WhatsApp**
- Botones de contacto y pedidos directos a WhatsApp
- Mensajes pre-formateados con información del producto

✅ **Estilos Personalizados**
- Paleta de colores: Navy, Accent (dorado), Accent2 (rojo)
- Tipografía: Bebas Neue, Barlow, Barlow Condensed
- Responsive design

## Personalización

### Cambiar Colores

Edita las variables en `client/src/index.css`:

```css
:root {
  --navy: #0a1628;
  --accent: #e8a020;
  --accent2: #d44a1a;
  /* ... más colores */
}
```

### Agregar Productos

Edita `client/public/productos.json`:

```json
{
  "nombre": "Nombre del Producto",
  "descripcion": "Descripción",
  "precio": 0,
  "etiqueta": "CATEGORÍA",
  "color": "#fff",
  "imagen": "img/nombre-imagen.png"
}
```

### Cambiar Información de Contacto

Busca en los componentes y actualiza:
- Teléfono WhatsApp: `+595973585691`
- Ubicación: `Hernandarias | Paraguay`

## Scripts Disponibles

```bash
pnpm dev       # Iniciar servidor de desarrollo
pnpm build     # Compilar para producción
pnpm preview   # Ver compilación en local
pnpm check     # Verificar tipos TypeScript
pnpm format    # Formatear código
```

## Tecnologías Utilizadas

- **Vite** - Build tool moderno
- **React 19** - Framework UI
- **TypeScript** - Tipado estático
- **Tailwind CSS 4** - Utilidades CSS
- **shadcn/ui** - Componentes UI
- **Wouter** - Enrutamiento ligero

## Soporte

Para preguntas o problemas, contacta a través de WhatsApp: +595973585691

## Licencia

© 2026 Kunert Fishing Ltda. Todos los derechos reservados.
