"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { AmountInput } from "@/components/amount-input";
import { describedBy, Field, FormAlert, SubmitButton } from "@/components/form-parts";
import { ColorPicker, IconPicker } from "@/components/icon-color-picker";
import { Input } from "@/components/ui/input";
import type { SavingGoal } from "@/lib/savings";
import { saveGoal } from "./actions";
import { DEFAULT_GOAL_COLOR, DEFAULT_GOAL_ICON, GOAL_ICONS } from "./options";

export function GoalForm({ goal }: { goal?: SavingGoal }) {
  const [state, action, pending] = useActionState(saveGoal, undefined);
  const [icon, setIcon] = useState(goal?.icon ?? DEFAULT_GOAL_ICON);
  const [color, setColor] = useState(goal?.color ?? DEFAULT_GOAL_COLOR);
  const fields = state?.fields;
  const generalError = fields && Object.keys(fields).length > 0 ? undefined : state?.error;

  // Kirim manual agar isian tidak di-reset saat ada error.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => action(formData));
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-6" noValidate>
      {goal && <input type="hidden" name="id" value={goal.id} />}
      <FormAlert message={generalError} />

      <Field id="name" label="Nama target" errors={fields?.name}>
        <Input
          id="name"
          name="name"
          maxLength={60}
          defaultValue={goal?.name}
          placeholder="Contoh: Liburan ke Bali"
          className="h-11"
          autoFocus={!goal}
          {...describedBy("name", fields?.name)}
        />
      </Field>

      <Field id="targetAmount" label="Target nominal" errors={fields?.targetAmount}>
        <AmountInput
          id="targetAmount"
          name="targetAmount"
          defaultValue={goal?.targetAmount}
          invalid={Boolean(fields?.targetAmount)}
          describedBy={fields?.targetAmount ? "targetAmount-error" : undefined}
        />
      </Field>

      <IconPicker name="icon" options={GOAL_ICONS} value={icon} color={color} onChange={setIcon} />
      <ColorPicker name="color" value={color} onChange={setColor} />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field id="targetDate" label="Tenggat (opsional)" errors={fields?.targetDate} hint="Kapan target ini ingin tercapai.">
          <Input
            id="targetDate"
            name="targetDate"
            type="date"
            defaultValue={goal?.targetDate ?? ""}
            className="h-11"
            {...describedBy("targetDate", fields?.targetDate, true)}
          />
        </Field>
        <Field id="note" label="Catatan (opsional)" errors={fields?.note}>
          <Input
            id="note"
            name="note"
            maxLength={200}
            defaultValue={goal?.note ?? ""}
            placeholder="Contoh: Tiket pesawat + hotel 4 malam"
            className="h-11"
            {...describedBy("note", fields?.note)}
          />
        </Field>
      </div>

      <SubmitButton pending={pending}>{pending ? "Menyimpan…" : goal ? "Simpan perubahan" : "Buat target"}</SubmitButton>
    </form>
  );
}
