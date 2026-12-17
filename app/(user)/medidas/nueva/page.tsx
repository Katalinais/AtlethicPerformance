"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/components/store";
import { Button, Field, PageHeader, Photo } from "@/components/ui";
import { todayISO } from "@/lib/mock-data";
import { parseDecimal } from "@/lib/parse";

export default function NuevaMedida() {
  const router = useRouter();
  const { addMeasurement } = useStore();
  const [error, setError] = useState("");
  const [photo, setPhoto] = useState<string>();
  const [v, setV] = useState({
    weight: "",
    waist: "",
    chest: "",
    hip: "",
    arm: "",
    note: "",
  });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setV({ ...v, [k]: e.target.value });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const weight = parseDecimal(v.weight);
    const waist = parseDecimal(v.waist);
    const chest = parseDecimal(v.chest);
    const hip = parseDecimal(v.hip);
    const arm = parseDecimal(v.arm);
    if (!weight || !waist || !chest || !hip || !arm)
      return setError(
        "Completa todas las medidas con números mayores que cero, por ejemplo 73,8.",
      );
    addMeasurement({
      id: `m${Date.now()}`,
      date: todayISO(),
      weight,
      waist,
      chest,
      hip,
      arm,
      note: v.note,
      tone: 40,
    });
    router.push("/medidas");
  }

  return (
    <form onSubmit={submit} className="max-w-xl">
      <PageHeader
        title="Nueva medición"
        sub="Registra tus medidas de hoy"
        back="/medidas"
      />
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <Field
            label="Peso"
            suffix="kg"
            inputMode="decimal"
            placeholder="73.8"
            value={v.weight}
            onChange={set("weight")}
          />
        </div>
        <Field
          label="Cintura"
          suffix="cm"
          inputMode="decimal"
          placeholder="82"
          value={v.waist}
          onChange={set("waist")}
        />
        <Field
          label="Pecho"
          suffix="cm"
          inputMode="decimal"
          placeholder="102"
          value={v.chest}
          onChange={set("chest")}
        />
        <Field
          label="Cadera"
          suffix="cm"
          inputMode="decimal"
          placeholder="96"
          value={v.hip}
          onChange={set("hip")}
        />
        <Field
          label="Brazo"
          suffix="cm"
          inputMode="decimal"
          placeholder="34.5"
          value={v.arm}
          onChange={set("arm")}
        />
        <div className="col-span-2">
          <Field
            label="Nota (opcional)"
            placeholder="¿Cómo te sentiste?"
            value={v.note}
            onChange={set("note")}
          />
        </div>
      </div>

      <p className="kicker mb-1.5 mt-5">Foto de referencia</p>
      <label className="flex cursor-pointer items-center gap-4 border border-dashed border-line bg-ink-2 p-3 hover:border-paper">
        <Photo src={photo} tone={40} className="h-24 w-20 shrink-0" />
        <span className="text-sm text-muted">
          <b className="block text-paper">
            {photo ? "Cambiar foto" : "Subir o tomar foto"}
          </b>
          Solo se muestra en pantalla; no se guarda.
        </span>
        <input
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) setPhoto(URL.createObjectURL(f));
          }}
        />
      </label>

      {error && (
        <p
          role="alert"
          className="mt-4 border-l-2 border-l-brand bg-brand/5 p-3 text-sm text-brand"
        >
          {error}
        </p>
      )}
      <Button type="submit" className="mt-6 w-full">
        Guardar medición
      </Button>
    </form>
  );
}
