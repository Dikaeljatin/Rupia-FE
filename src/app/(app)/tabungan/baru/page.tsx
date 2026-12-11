import type { Metadata } from "next";
import { BackHeader } from "@/components/back-header";
import { GoalForm } from "../_components/goal-form";

export const metadata: Metadata = { title: "Buat target tabungan" };

export default function BuatTargetPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <BackHeader href="/tabungan" backLabel="Tabungan" title="Buat target tabungan" />
      <GoalForm />
    </div>
  );
}
