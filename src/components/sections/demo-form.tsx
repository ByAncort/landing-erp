"use client";

import { useEffect, useRef, useState } from "react";
import { CaretDown, Check, CheckCircle, WarningCircle } from "@phosphor-icons/react";
import { z } from "zod";
import { useModulos } from "@/components/modulos-context";
import { botonPrimario } from "@/components/ui/cta-link";
import type { ModuloId } from "@/content/site";
import { solicitudDemoSchema } from "@/lib/demo-schema";
import { cn } from "@/lib/utils";

type Estado = { tipo: "inicial" } | { tipo: "enviando" } | { tipo: "listo" } | { tipo: "error"; mensaje: string };
type Errores = Partial<Record<string, string[]>>;

const campoBase =
  "mt-2 block h-12 w-full rounded-xl border border-line-strong bg-canvas px-4 text-base text-ink placeholder:text-ink-mute transition-colors duration-700 ease-fluid hover:border-ink-soft focus:border-accent focus:outline-none aria-[invalid=true]:border-red-600";

export function DemoForm({
  planes,
  modulos,
  rangos,
  aviso,
}: {
  /** Planes publicados en el ERP. Sin planes, se pregunta por módulos. */
  planes: { codigo: string; nombre: string }[];
  modulos: { id: ModuloId; nombre: string }[];
  rangos: readonly string[];
  aviso: string;
}) {
  const { seleccion, alternar, plan, elegirPlan } = useModulos();
  const [estado, setEstado] = useState<Estado>({ tipo: "inicial" });
  const [errores, setErrores] = useState<Errores>({});
  const confirmacion = useRef<HTMLDivElement>(null);
  const formulario = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (estado.tipo === "listo") confirmacion.current?.focus();
  }, [estado.tipo]);

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const cuerpo = {
      nombre: datos.get("nombre"),
      empresa: datos.get("empresa"),
      cargo: datos.get("cargo"),
      email: datos.get("email"),
      telefono: datos.get("telefono") ?? "",
      empleados: datos.get("empleados"),
      plan,
      modulos: [...seleccion],
      sitio: datos.get("sitio") ?? "",
    };

    // Validación en el cliente con el mismo esquema del servidor: errores en línea, sin ida y vuelta.
    const local = solicitudDemoSchema.safeParse(cuerpo);
    if (!local.success) {
      const campos = z.flattenError(local.error).fieldErrors as Errores;
      setErrores(campos);
      setEstado({ tipo: "inicial" });
      const primero = Object.keys(campos)[0];
      if (primero) formulario.current?.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus();
      return;
    }

    setEstado({ tipo: "enviando" });
    setErrores({});

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cuerpo),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errores?: Errores };
      if (res.ok && json.ok) {
        setEstado({ tipo: "listo" });
        return;
      }
      setErrores(json.errores ?? {});
      setEstado({ tipo: "error", mensaje: json.error ?? "No pudimos enviar la solicitud. Intenta de nuevo." });
    } catch {
      setEstado({ tipo: "error", mensaje: "No hay conexión. Revisa tu internet e intenta de nuevo." });
    }
  }

  if (estado.tipo === "listo") {
    return (
      <div
        ref={confirmacion}
        tabIndex={-1}
        role="status"
        className="flex flex-col justify-center rounded-2xl border border-line-strong bg-canvas p-8 outline-none"
      >
        <CheckCircle aria-hidden="true" weight="fill" className="size-8 text-accent" />
        <h3 className="mt-6 text-2xl font-semibold tracking-tight text-ink">Recibimos tu solicitud</h3>
        <p className="mt-2 max-w-md text-ink-soft">Te vamos a escribir al correo que dejaste para coordinar la demo.</p>
      </div>
    );
  }

  const enviando = estado.tipo === "enviando";
  const error = (campo: string) => errores[campo]?.[0];

  return (
    <form ref={formulario} onSubmit={enviar} noValidate className="relative" aria-describedby="aviso-datos" aria-busy={enviando}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Campo id="nombre" etiqueta="Nombre" error={error("nombre")}>
          <input id="nombre" name="nombre" required minLength={2} autoComplete="name" className={campoBase} aria-invalid={!!error("nombre")} aria-describedby={error("nombre") ? "nombre-error" : undefined} />
        </Campo>
        <Campo id="empresa" etiqueta="Empresa" error={error("empresa")}>
          <input id="empresa" name="empresa" required minLength={2} autoComplete="organization" className={campoBase} aria-invalid={!!error("empresa")} aria-describedby={error("empresa") ? "empresa-error" : undefined} />
        </Campo>
        <Campo id="cargo" etiqueta="Cargo" error={error("cargo")}>
          <input id="cargo" name="cargo" required minLength={2} autoComplete="organization-title" className={campoBase} aria-invalid={!!error("cargo")} aria-describedby={error("cargo") ? "cargo-error" : undefined} />
        </Campo>
        <Campo id="empleados" etiqueta="N° de empleados" error={error("empleados")}>
          <div className="relative">
            <select
              id="empleados"
              name="empleados"
              required
              defaultValue=""
              className={cn(campoBase, "appearance-none pr-12 invalid:text-ink-mute")}
              aria-invalid={!!error("empleados")}
              aria-describedby={error("empleados") ? "empleados-error" : undefined}
            >
              <option value="" disabled>
                Selecciona un rango
              </option>
              {rangos.map((r) => (
                <option key={r} value={r} className="text-ink">
                  {r}
                </option>
              ))}
            </select>
            <CaretDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-soft" />
          </div>
        </Campo>
        <Campo id="email" etiqueta="Correo de trabajo" error={error("email")}>
          <input id="email" name="email" type="email" required autoComplete="email" inputMode="email" className={campoBase} aria-invalid={!!error("email")} aria-describedby={error("email") ? "email-error" : undefined} />
        </Campo>
        <Campo id="telefono" etiqueta="Teléfono" opcional error={error("telefono")}>
          <input id="telefono" name="telefono" type="tel" autoComplete="tel" placeholder="+56 9" className={campoBase} aria-invalid={!!error("telefono")} aria-describedby={error("telefono") ? "telefono-error" : undefined} />
        </Campo>
      </div>

      {planes.length > 0 && (
        <fieldset className="mt-8">
          <legend className="text-sm font-semibold text-ink">Plan de interés</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {[...planes, { codigo: "", nombre: "Todavía no lo sé" }].map((p) => {
              const marcado = plan === p.codigo;
              return (
                <label
                  key={p.codigo}
                  className={cn(
                    "press flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
                    marcado ? "border-brand bg-brand/15 text-ink" : "border-line-strong text-ink-soft hover:text-ink",
                  )}
                >
                  <input type="radio" name="plan" value={p.codigo} checked={marcado} onChange={() => elegirPlan(p.codigo)} className="sr-only" />
                  {marcado && <Check aria-hidden="true" weight="bold" className="size-3 text-accent" />}
                  {p.nombre}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {planes.length === 0 && (
        <fieldset className="mt-8">
          <legend className="text-sm font-semibold text-ink">
            Módulos de interés <span className="font-normal text-ink-mute">(opcional)</span>
          </legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {modulos.map((m) => {
              const marcado = seleccion.has(m.id);
              return (
                <label
                  key={m.id}
                  className={cn(
                    "press flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
                    marcado ? "border-brand bg-brand/15 text-ink" : "border-line-strong text-ink-soft hover:text-ink",
                  )}
                >
                  <input type="checkbox" name="modulos" value={m.id} checked={marcado} onChange={() => alternar(m.id)} className="sr-only" />
                  {marcado && <Check aria-hidden="true" weight="bold" className="size-3 text-accent" />}
                  {m.nombre}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="sitio">No completar</label>
        <input id="sitio" name="sitio" tabIndex={-1} autoComplete="off" />
      </div>

      {estado.tipo === "error" && (
        <p role="alert" className="mt-8 flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
          <WarningCircle aria-hidden="true" weight="fill" className="mt-0.5 size-4 shrink-0 text-red-700" />
          {estado.mensaje}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <button type="submit" disabled={enviando} className={cn(botonPrimario, "px-6 py-3 disabled:cursor-wait disabled:opacity-70")}>
          {enviando ? <span className="animate-pulse">Enviando solicitud</span> : "Solicitar demo"}
        </button>
        <p id="aviso-datos" className="text-sm text-ink-mute">
          {aviso}
        </p>
      </div>
    </form>
  );
}

function Campo({
  id,
  etiqueta,
  opcional,
  error,
  children,
}: {
  id: string;
  etiqueta: string;
  opcional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {etiqueta} {opcional && <span className="font-normal text-ink-mute">(opcional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
