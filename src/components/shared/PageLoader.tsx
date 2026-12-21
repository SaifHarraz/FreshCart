import { LoaderCircle } from "lucide-react";

export default function PageLoader({ label, color = "text-primary-600" }: { label: string; color?: string }) {
  return <div className="flex min-h-[60vh] flex-col items-center justify-center"><span className={`mb-4 flex size-20 items-center justify-center rounded-2xl bg-primary-50 ${color}`}><LoaderCircle className="size-9 animate-spin"/></span><p className="font-medium text-gray-900">{label}</p><p className="mt-1 text-sm text-gray-500">Please wait</p></div>;
}
