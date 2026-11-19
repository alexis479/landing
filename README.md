# Pollos Q’ Delicia

## Desarrollo local

Con una versión de Node.js compatible con Vite 7, ejecuta estos comandos.

```bash
npm ci
npm run dev
```

`npm run build` comprueba TypeScript y genera la landing estática en `dist/`. `npm run preview` sirve esa versión para comprobarla antes de publicar.

## Componentes animados

- `components/ui/lamp.tsx` contiene `LampContainer`. Recibe `children` y `className` opcionales, y el color y la posición de la luz se pueden ajustar con `--lamp-color`, `--lamp-x` y `--lamp-y`.
- `components/ui/shape-landing-hero.tsx` contiene `HeroGeometric`. La demostración de `components/shape-landing-hero-demo.tsx` muestra el titular, el distintivo con un icono de Lucide y las opciones de tamaño, giro y desplazamiento. En la landing se usa su modo decorativo sobre la portada.
- `components/lamp-demo.tsx` conserva el ejemplo de la lámpara con texto animado. `src/main.tsx` monta ambos efectos. Las animaciones siguen la preferencia de movimiento del sistema.
- `estilos.css` es la hoja global y la entrada de Tailwind. `lib/utils.ts` contiene `cn`, que combina clases y resuelve utilidades de Tailwind que se contradicen.

`components/ui/` es la carpeta de componentes reutilizables que indica `components.json`. De esta forma, los imports `@/components/ui/...` y los componentes que añade la CLI de shadcn usan la misma ruta. Este proyecto ya tiene la configuración. Para agregar otro componente, por ejemplo un botón, ejecuta `npx shadcn@latest add button`.

Para preparar otro proyecto desde cero, crea un proyecto de Vite con la plantilla `react-ts`, instala `tailwindcss` y `@tailwindcss/vite`, y agrega el plugin en `vite.config.ts` y `@import "tailwindcss";` en la hoja global. Configura el mismo alias `@` en Vite y TypeScript antes de ejecutar `npx shadcn@latest init`. [Guía de shadcn para Vite](https://ui.shadcn.com/docs/installation/vite) · [Guía de Tailwind para Vite](https://tailwindcss.com/docs/installation/using-vite)
