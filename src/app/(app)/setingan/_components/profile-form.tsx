"use client";

import { CircleCheck, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useActionForm } from "@/hooks/use-action-form";
import { updateProfile, type FormState } from "./actions";

export function ProfileForm({ name }: { name: string }) {
  const { state, onSubmit, pending } = useActionForm<FormState>(updateProfile, undefined);
  const error = state?.fields?.name?.[0] ?? state?.error;

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-2" noValidate>
      <Label htmlFor="profile-name">Nama</Label>
      <div className="flex gap-2">
        <Input
          id="profile-name"
          name="name"
          defaultValue={name}
          maxLength={60}
          autoComplete="name"
          className="h-11"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "profile-name-error" : undefined}
        />
        <Button type="submit" size="lg" className="h-11 shrink-0 px-4" disabled={pending}>
          {pending && <LoaderCircle className="animate-spin" aria-hidden />}
          Simpan
        </Button>
      </div>
      <p aria-live="polite" className="text-sm empty:hidden">
        {error ? (
          <span id="profile-name-error" className="text-destructive">
            {error}
          </span>
        ) : state?.savedAt ? (
          <span className="inline-flex items-center gap-1.5 text-income">
            <CircleCheck className="size-4" aria-hidden />
            Nama tersimpan
          </span>
        ) : null}
      </p>
    </form>
  );
}
