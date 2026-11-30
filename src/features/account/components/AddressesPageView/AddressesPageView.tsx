"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Pencil, Phone, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { showFormResultToast, showValidationToast } from "@/lib/form-feedback";
import { addAddress } from "@/features/account/actions/account.actions";
import { addAddressSchema, type AddAddressFormValues } from "@/features/account/schemas/account.schemas";
import AccountPageHero from "../AccountPageHero/AccountPageHero";
import AccountNavigation from "../AccountNavigation/AccountNavigation";
import type { AddressesPageProps } from "../../types/account.types";

export default function AddressesPageView({ addresses: initialAddresses }: AddressesPageProps) {
  const addresses = initialAddresses;
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState("");
  const [messageIsError, setMessageIsError] = useState(false);
  const form = useForm<AddAddressFormValues>({
    resolver: zodResolver(addAddressSchema),
    defaultValues: { name: "", details: "", phone: "", city: "" },
  });

  async function submitAddress(values: AddAddressFormValues) {
    setMessage("");
    try {
      const result = await addAddress(values);
      if (!result?.success) {
        for (const [name, error] of Object.entries(result?.fieldErrors ?? {})) {
          if (["name", "details", "phone", "city"].includes(name)) form.setError(name as keyof AddAddressFormValues, { message: error });
        }
        setMessage(result?.message ?? "Unable to save the address. Please try again.");
        setMessageIsError(true);
        showFormResultToast(result, { success: "Address saved", error: "Address save failed", successFallback: "Your address was added.", errorFallback: "Unable to save the address. Please try again." });
        return;
      }
      form.reset();
      setAdding(false);
      setMessage(result.message);
      setMessageIsError(false);
      showFormResultToast(result, { success: "Address saved", error: "Address save failed", successFallback: "Your address was added.", errorFallback: "Unable to save the address. Please try again." });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unable to save the address. Please try again.";
      setMessage(errorMessage);
      setMessageIsError(true);
      showFormResultToast({ success: false, message: errorMessage }, { success: "Address saved", error: "Address save failed", successFallback: "Your address was added.", errorFallback: "Unable to save the address. Please try again." });
    }
  }

  return <><AccountPageHero title="My Account" description="Manage your addresses and account settings" icon={MapPin}/><div className="mx-auto grid w-full max-w-screen-2xl gap-6 bg-gray-50/70 px-4 py-8 md:grid-cols-[288px_minmax(0,1fr)] md:gap-8"><AccountNavigation active="addresses"/><section className="min-h-96"><div className="flex items-start justify-between gap-4"><div><h2 className="text-xl font-bold text-gray-900">My Addresses</h2><p className="mt-1 text-sm text-gray-500">Manage your saved delivery addresses</p></div><Button type="button" onClick={() => { setAdding((open) => !open); setMessage(""); }} aria-expanded={adding} className="shrink-0 bg-green-600"><Plus className="size-4"/><span className="hidden sm:inline">Add Address</span><span className="sm:hidden">Add</span></Button></div>
    {message && <p role="status" className={`mt-4 text-sm ${messageIsError ? "text-red-600" : "text-green-700"}`}>{message}</p>}
    {adding && <form onSubmit={form.handleSubmit(submitAddress, (errors) => showValidationToast(errors, "Address save failed"))} noValidate className="mt-5 max-w-2xl rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"><h3 className="mb-4 font-semibold text-gray-900">Add a delivery address</h3><FieldGroup className="gap-4">
      {([{ name: "name", label: "Address name", placeholder: "e.g. Home" }, { name: "city", label: "City", placeholder: "Cairo" }, { name: "details", label: "Street Address", placeholder: "Street name, building number, floor, apartment..." }, { name: "phone", label: "Phone Number", placeholder: "01xxxxxxxxx" }] as const).map(({ name, label, placeholder }) => <Controller key={name} name={name} control={form.control} render={({ field, fieldState }) => <Field data-invalid={fieldState.invalid} className="gap-2"><FieldLabel htmlFor={`address-${name}`} className="text-sm text-gray-700">{label}</FieldLabel><Input {...field} id={`address-${name}`} placeholder={placeholder} className="h-11" aria-invalid={fieldState.invalid}/><FieldError errors={[fieldState.error]}/></Field>}/>)}
    </FieldGroup><div className="mt-5 flex gap-3"><Button type="button" variant="outline" onClick={() => { setAdding(false); form.reset(); }}>Cancel</Button><Button type="submit" disabled={form.formState.isSubmitting} className="bg-green-600">{form.formState.isSubmitting ? "Saving…" : "Save Address"}</Button></div></form>}
    {addresses.length ? <div className="mt-6 max-w-2xl space-y-4">{addresses.map((address) => <article key={address.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"><div className="flex items-start gap-4"><span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600"><MapPin className="size-5"/></span><div className="min-w-0 flex-1"><h3 className="font-semibold text-gray-900">{address.name}</h3><p className="mt-1 text-sm text-gray-600">{address.city}</p><p className="mt-3 flex items-center gap-2 text-sm text-gray-500"><Phone className="size-3.5"/>{address.phone}</p><p className="mt-2 flex items-center gap-2 text-sm text-gray-500"><MapPin className="size-3.5"/>{address.address}</p>{address.isDefault && <span className="mt-3 inline-flex rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">Default address</span>}</div><div className="flex gap-2"><Button type="button" variant="secondary" size="icon" aria-label={`Edit ${address.name}`} disabled className="size-9 text-gray-600"><Pencil className="size-4"/></Button><Button type="button" variant="secondary" size="icon" aria-label={`Delete ${address.name}`} disabled className="size-9 text-gray-600"><Trash2 className="size-4"/></Button></div></div></article>)}</div> : <div className="mt-6 rounded-2xl border border-dashed bg-white p-10 text-center text-sm text-gray-500">No saved addresses yet. Add an address to make checkout faster.</div>}
  </section></div></>;
}
