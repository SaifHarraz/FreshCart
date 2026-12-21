"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Pencil, Phone, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { addAddress, removeAddress, updateAddress } from "@/features/addresses/actions/addresses.actions";
import { addAddressSchema } from "@/features/addresses/schemas/address.schema";
import type { AddAddressFormValues } from "@/features/addresses/types/address.types";
import type { AddressesPageProps } from "@/features/addresses/types/address.types";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from "@/components/ui/alert-dialog";

export default function AddressesPageView({ addresses: initialAddresses }: AddressesPageProps) {
  const router = useRouter();
  const addresses = initialAddresses;
  const [adding, setAdding] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [deletingAddressId, setDeletingAddressId] = useState<string | null>(null);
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
        toast.add({ title: "Address save failed", description: result.message, type: "error" });
        return;
      }
      form.reset();
      setAdding(false);
      router.refresh();
      setMessage(result.message);
      setMessageIsError(false);
      toast.add({ title: "Address saved", description: result.message, type: "success" });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unable to save the address. Please try again.";
      setMessage(errorMessage);
      setMessageIsError(true);
      toast.add({ title: "Address save failed", description: errorMessage ?? "Unable to save the address. Please try again.", type: "error" });
    }
  }

  async function submitEditAddress(values: AddAddressFormValues) {
    if (!editingAddressId) return;
    const result = await updateAddress(editingAddressId, values);
    toast.add({ title: result.success ? "Address updated" : "Address update failed", description: result.message, type: result.success ? "success" : "error" });
    if (result.success) {
      setEditingAddressId(null);
      form.reset();
      router.refresh();
    }
  }

  return <section className="min-h-[60vh]"><div className="flex items-start justify-between gap-4"><div><h2 className="text-xl font-bold text-gray-900">My Addresses</h2><p className="mt-1 text-sm text-gray-500">Manage your saved delivery addresses</p></div><Button type="button" onClick={() => { setAdding((open) => !open); setMessage(""); }} aria-expanded={adding} className="shrink-0 bg-green-600"><Plus className="size-4"/><span className="hidden sm:inline">Add Address</span><span className="sm:hidden">Add</span></Button></div>
    {message && <p role="status" className={`mt-4 text-sm ${messageIsError ? "text-red-600" : "text-green-700"}`}>{message}</p>}
    {adding && <form onSubmit={form.handleSubmit(submitAddress, (errors) => toast.add({ title: "Address save failed", description: errors[Object.keys(errors)[0] as keyof typeof errors]?.message ?? "Please check the highlighted fields and try again.", type: "error" }))} noValidate className="mt-5 max-w-2xl rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"><h3 className="mb-4 font-semibold text-gray-900">Add a delivery address</h3><FieldGroup className="gap-4">
      {([{ name: "name", label: "Address name", placeholder: "e.g. Home" }, { name: "city", label: "City", placeholder: "Cairo" }, { name: "details", label: "Street Address", placeholder: "Street name, building number, floor, apartment..." }, { name: "phone", label: "Phone Number", placeholder: "01xxxxxxxxx" }] as const).map(({ name, label, placeholder }) => <Controller key={name} name={name} control={form.control} render={({ field, fieldState }) => <Field data-invalid={fieldState.invalid} className="gap-2"><FieldLabel htmlFor={`address-${name}`} className="text-sm text-gray-700">{label}</FieldLabel><Input {...field} id={`address-${name}`} placeholder={placeholder} className="h-11" aria-invalid={fieldState.invalid}/><FieldError errors={[fieldState.error]}/></Field>}/>)}
    </FieldGroup><div className="mt-5 flex gap-3"><Button type="button" variant="outline" onClick={() => { setAdding(false); form.reset(); }}>Cancel</Button><Button type="submit" disabled={form.formState.isSubmitting} className="bg-green-600">{form.formState.isSubmitting ? "Saving…" : "Save Address"}</Button></div></form>}
    {addresses.length ? <div className="mt-6 max-w-2xl space-y-4">{addresses.map((address) => <article key={address._id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"><div className="flex items-start gap-4"><span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600"><MapPin className="size-5"/></span><div className="min-w-0 flex-1"><h3 className="font-semibold text-gray-900">{address.name}</h3><p className="mt-1 text-sm text-gray-600">{address.city}</p><p className="mt-3 flex items-center gap-2 text-sm text-gray-500"><Phone className="size-3.5"/>{address.phone}</p><p className="mt-2 flex items-center gap-2 text-sm text-gray-500"><MapPin className="size-3.5"/>{address.details}</p></div><div className="flex gap-2"><Button type="button" variant="secondary" size="icon" aria-label={`Edit ${address.name}`} className="size-9 text-gray-600" onClick={() => { setEditingAddressId(address._id); form.reset({ name: address.name, city: address.city, details: address.details, phone: address.phone }); }}><Pencil className="size-4"/></Button><Button type="button" variant="secondary" size="icon" aria-label={`Delete ${address.name}`} className="size-9 text-gray-600" onClick={() => setDeletingAddressId(address._id)}><Trash2 className="size-4"/></Button></div></div></article>)}</div> : <div className="mt-6 rounded-2xl border border-dashed bg-white p-10 text-center text-sm text-gray-500">No saved addresses yet. Add an address to make checkout faster.</div>}
    <Dialog open={editingAddressId !== null} onOpenChange={(open) => { if (!open) { setEditingAddressId(null); form.reset(); } }}><DialogContent><DialogTitle>Edit address</DialogTitle><DialogDescription>Update the saved delivery address.</DialogDescription><form onSubmit={form.handleSubmit(submitEditAddress)} noValidate className="space-y-4">{([{ name: "name", label: "Address name" }, { name: "city", label: "City" }, { name: "details", label: "Street address" }, { name: "phone", label: "Phone number" }] as const).map(({ name, label }) => <Controller key={name} name={name} control={form.control} render={({ field, fieldState }) => <Field data-invalid={fieldState.invalid}><FieldLabel htmlFor={`edit-${name}`}>{label}</FieldLabel><Input {...field} id={`edit-${name}`} aria-invalid={fieldState.invalid}/><FieldError errors={[fieldState.error]}/></Field>}/>) }<div className="flex justify-end gap-2"><Button type="button" variant="outline" onClick={() => setEditingAddressId(null)}>Cancel</Button><Button type="submit" disabled={form.formState.isSubmitting} className="bg-green-600">{form.formState.isSubmitting ? "Saving…" : "Save changes"}</Button></div></form></DialogContent></Dialog>
    <AlertDialog open={deletingAddressId !== null} onOpenChange={(open) => { if (!open) setDeletingAddressId(null); }}><AlertDialogContent><AlertDialogTitle>Remove this address?</AlertDialogTitle><AlertDialogDescription>This saved address will be deleted from your account.</AlertDialogDescription><div className="flex justify-end gap-2"><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={async () => { if (!deletingAddressId) return; const result = await removeAddress(deletingAddressId); toast.add({ title: result.success ? "Address removed" : "Address removal failed", description: result.message, type: result.success ? "success" : "error" }); setDeletingAddressId(null); if (result.success) router.refresh(); }}>Remove address</AlertDialogAction></div></AlertDialogContent></AlertDialog>
  </section>;
}
