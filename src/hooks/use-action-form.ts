"use client";

import { startTransition, useActionState, type FormEvent } from "react";

/**
 * Seperti `useActionState`, tapi form dikirim manual lewat `onSubmit`
 * sehingga React tidak mengosongkan isian ketika server mengembalikan error.
 */
export function useActionForm<State>(
  action: (state: Awaited<State>, formData: FormData) => State | Promise<State>,
  initial: Awaited<State>,
) {
  const [state, dispatch, pending] = useActionState(action, initial);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => dispatch(formData));
  }

  return { state, onSubmit, pending };
}
