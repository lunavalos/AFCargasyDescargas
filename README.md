# AF Cargas y Descargas — Sitio Web Corporativo

Rediseño moderno y bilingüe (Español / Inglés) del sitio web oficial de **AF Cargas y Descargas S.A. de C.V.** (Saltillo, Coahuila, México), construido con **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4** y **Framer Motion**.

## Características

- **Multi-idioma:**
  - Español (idioma principal): `/`
  - Inglés: `/en`
- **Diseño y animaciones:**
  - Header flotante unificado con logotipo adaptativo según el fondo de cada sección.
  - Hero con efecto de profundidad en capas, aparición enmascarada de texto y parallax vertical al mover el cursor y hacer scroll.
  - Secciones alternadas en blanco y azul corporativo (`#01233e`) con acentos en amarillo (`#fea01e`) y fondos con video local.
  - Galería interactiva con visor Lightbox, mapa de Google Maps integrado y modal de Aviso de Privacidad.
- **Formulario de contacto:** endpoint listo en `/api/contact` (`src/app/api/contact/route.ts`) para conectar con SMTP o Resend.

## Requisitos previos

- Node.js 18 o superior
- npm 9 o superior

## Instalación y uso local

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Iniciar servidor de producción
npm run start
```

El sitio estará disponible en `http://localhost:3000` (Español) y `http://localhost:3000/en` (Inglés).

## Despliegue

Compatible de forma nativa con **Vercel** (recomendado para Next.js): conecta este repositorio en Vercel y despliega directamente sin configuración adicional.
