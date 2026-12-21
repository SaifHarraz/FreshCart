"use client";

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { cn } from "@/lib/utils";

function AlertDialog({ ...props }: AlertDialogPrimitive.Root.Props) { return <AlertDialogPrimitive.Root {...props}/>; }
function AlertDialogTrigger({ ...props }: AlertDialogPrimitive.Trigger.Props) { return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props}/>; }
function AlertDialogContent({ className, ...props }: AlertDialogPrimitive.Popup.Props) { return <AlertDialogPrimitive.Portal><AlertDialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/50"/><AlertDialogPrimitive.Popup data-slot="alert-dialog-content" className={cn("fixed top-1/2 left-1/2 z-50 grid w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl border bg-background p-6 shadow-lg outline-none", className)} {...props}/></AlertDialogPrimitive.Portal>; }
function AlertDialogTitle({ className, ...props }: AlertDialogPrimitive.Title.Props) { return <AlertDialogPrimitive.Title data-slot="alert-dialog-title" className={cn("text-lg font-semibold", className)} {...props}/>; }
function AlertDialogDescription({ className, ...props }: AlertDialogPrimitive.Description.Props) { return <AlertDialogPrimitive.Description data-slot="alert-dialog-description" className={cn("text-sm text-muted-foreground", className)} {...props}/>; }
function AlertDialogCancel({ className, ...props }: AlertDialogPrimitive.Close.Props) { return <AlertDialogPrimitive.Close data-slot="alert-dialog-cancel" className={cn("inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium transition-colors hover:bg-accent", className)} {...props}/>; }
function AlertDialogAction({ className, ...props }: AlertDialogPrimitive.Close.Props) { return <AlertDialogPrimitive.Close data-slot="alert-dialog-action" className={cn("inline-flex h-9 items-center justify-center rounded-md bg-destructive px-4 text-sm font-medium text-white transition-colors hover:bg-destructive/90", className)} {...props}/>; }

export { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogCancel, AlertDialogAction };
