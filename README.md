# Studio Admin — TanStack Start (Clean Starter)

Aplicación administrativa limpia construida sobre **Studio Design System**: shell, navegación, layouts, runtime de apariencia, Theme Engine con presets, importación de Design Profiles y Theme Studio incluidos. Sin módulos demostrativos: los dashboards, apps canónicas y galería completa viven en **Studio Showcase** (repositorio `studio-design-system`, carpeta `apps/showcase/`).

## Stack

- TanStack Start (SSR) + React 19 + TypeScript, Vite 8
- Base UI + Tailwind CSS 4 (primitives shadcn en `src/components/ui`)
- TanStack Router con rutas tipadas; TanStack Table para el patrón DataTable

## Incluye

- App Shell con navegación lateral, header y layouts
- Autenticación (v1/v2) y páginas de estado
- Panel limpio sin estadísticas inventadas + recurso funcional de clientes (tabla, formularios validados, detalle)
- Theme Studio (`/dashboard/theme-studio`): presets inmutables, temas personalizados con herencia, importación/exportación JSON/CSS y Design Profiles
- Núcleo visual portable en `src/studio-theme-engine`, `src/studio-theme-editor` y `src/studio-patterns` (copias verbatim del engine central)

## Desarrollo

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build
npm run types:check
```

## Sistema de diseño

Una sola fuente de verdad: https://github.com/JhonMA82/studio-design-system
(contrato de tokens, Theme Engine, patrones, registry `@studio`, skills de agente y Reference Matrix generada). Las capacidades bajo demanda —calendario, kanban, chat, correo, file manager, gráficas especializadas— se instalan desde el registry o se construyen como dominio; no vienen preinstaladas.

Este repositorio es un GitHub Template: úsalo para crear aplicaciones nuevas y concentra tu trabajo en el dominio.
