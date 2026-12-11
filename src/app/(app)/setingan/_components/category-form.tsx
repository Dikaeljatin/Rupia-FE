"use client";

import { useState } from "react";
import { CategoryIcon } from "@/components/category-icon";
import { describedBy, Field, FormAlert, SubmitButton } from "@/components/form-parts";
import { ColorPicker, IconPicker } from "@/components/icon-color-picker";
import { Input } from "@/components/ui/input";
import { useActionForm } from "@/hooks/use-action-form";
import { CATEGORY_ICON_OPTIONS } from "@/lib/palette";
import type { Category, TransactionType } from "@/lib/transactions";
import { saveCategory, type FormState } from "./actions";

export function CategoryForm({ type, category }: { type: TransactionType; category?: Category }) {
  const { state, onSubmit, pending } = useActionForm<FormState>(saveCategory, undefined);
  const [name, setName] = useState(category?.name ?? "");
  const [icon, setIcon] = useState(category?.icon ?? (type === "INCOME" ? "circle-plus" : "circle-minus"));
  const [color, setColor] = useState(category?.color ?? (type === "INCOME" ? "#16a34a" : "#ea580c"));
  const fields = state?.fields;
  const generalError = fields && Object.keys(fields).length > 0 ? undefined : state?.error;

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-6" noValidate>
      {category && <input type="hidden" name="id" value={category.id} />}
      <input type="hidden" name="type" value={type} />
      <FormAlert message={generalError} />

      {/* Pratinjau */}
      <div className="flex items-center gap-3 rounded-2xl bg-card p-4 ring-1 ring-border" aria-hidden>
        <CategoryIcon icon={icon} color={color} className="size-11" />
        <div className="min-w-0">
          <p className="truncate font-medium">{name.trim() || "Nama kategori"}</p>
          <p className="text-sm text-muted-foreground">{type === "INCOME" ? "Pemasukan" : "Pengeluaran"}</p>
        </div>
      </div>

      <Field id="category-name" label="Nama kategori" errors={fields?.name}>
        <Input
          id="category-name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={30}
          placeholder={type === "INCOME" ? "Contoh: Freelance" : "Contoh: Kopi"}
          className="h-11"
          autoFocus={!category}
          {...describedBy("category-name", fields?.name)}
        />
      </Field>

      <IconPicker name="icon" options={CATEGORY_ICON_OPTIONS} value={icon} color={color} onChange={setIcon} />
      <ColorPicker name="color" value={color} onChange={setColor} />

      <SubmitButton pending={pending}>{pending ? "Menyimpan…" : category ? "Simpan perubahan" : "Tambah kategori"}</SubmitButton>
    </form>
  );
}
