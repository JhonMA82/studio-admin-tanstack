import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/(main)/dashboard/default")({
  component: Page,
});

function Page() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Panel</h1>
        <p className="text-muted-foreground">
          Punto de partida limpio de Studio. Construye tu dominio sobre el shell, los patrones de datos y el sistema de
          apariencia incluidos.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Clientes</CardTitle>
            <CardDescription>
              Recurso funcional de ejemplo: tabla con búsqueda y paginación, formularios validados y detalle.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button render={<Link to="/dashboard/customers" />}>Abrir clientes</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Apariencia</CardTitle>
            <CardDescription>
              Presets, perfiles de diseño y Theme Studio sobre el mismo contrato visual en todos los stacks.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button render={<Link to="/dashboard/theme-studio" />}>Abrir Theme Studio</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
