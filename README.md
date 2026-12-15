# Studio Admin — TanStack Start (Clean Starter)

Aplicación administrativa limpia construida sobre **Studio Design System**: shell, navegación, layouts, runtime de apariencia, Theme Engine con presets, importación de Design Profiles y Theme Studio incluidos. Sin módulos demostrativos: los dashboards, apps canónicas y galería completa viven en **Studio Showcase** (repositorio `studio-design-system`, carpeta `apps/showcase/`).

## Capturas

Capturas reales del starter limpio común (tomadas de Next.js); el shell, los tokens y el Theme Studio son idénticos en los cuatro stacks.

| Panel | Clientes |
| --- | --- |
| <img src="media/dashboard.png" alt="Panel limpio" width="100%" /> | <img src="media/customers.png" alt="Clientes" width="100%" /> |
| **Theme Studio** | **Login** |
| <img src="media/theme-studio.png" alt="Theme Studio" width="100%" /> | <img src="media/login.png" alt="Login" width="100%" /> |

<details>
<summary>Modo oscuro</summary>

![Panel en modo oscuro](media/dashboard-dark.png)

</details>

---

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

## Créditos

Este template se construye sobre **Studio Admin**, el trabajo de **Mohammed Arham Khan** ([@arhamkhnz](https://github.com/arhamkhnz)), publicado bajo licencia MIT.

- Plantilla TanStack Start original: [tanstack-shadcn-admin-dashboard](https://github.com/arhamkhnz/tanstack-shadcn-admin-dashboard)
- Familia Next.js de la que deriva el sistema visual: [next-shadcn-admin-dashboard](https://github.com/arhamkhnz/next-shadcn-admin-dashboard)

Copyright (c) Mohammed Arham Khan. La procedencia por commit y la atribución completa están en el repositorio central: [studio-design-system/docs/audit/upstream-provenance.md](https://github.com/JhonMA82/studio-design-system/blob/main/docs/audit/upstream-provenance.md). Este repositorio conserva su aviso de licencia MIT.


