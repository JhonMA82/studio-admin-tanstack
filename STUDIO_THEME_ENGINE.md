# Studio Admin TanStack Start + Theme Engine

## Theme Engine (Etapa 2)

Motor portable @studio/theme-engine 0.1.0 copiado verbatim en la ruta de engine de esta app (ver manifiesto SHA256 en el repo central studio-design-system: docs/stage-02-engine-manifest.json). Identico en los 4 stacks: contratos de preferencias (7 claves upstream), presets, resolver, runtime, persistencia y bootstrap.
Los ficheros de preferencias/stores/theme-boot de esta app son shims finos sobre el engine; las pantallas y componentes no fueron reescritos.

## Ejecutar

npm ci --ignore-scripts
npm run build
PORT=3103 node .output/server/index.mjs

Persistencia: cookies cliente + mirror localStorage. server-cookie via createServerFn (@/server/server-actions) inyectada en el shim. Fuentes: stylesheet links (adapter), registry tipado contra FontId.
Nota: tsc upstream trae 4 errores preexistentes ajenos al engine (ver repo central, docs/stage-02-integration.md).
