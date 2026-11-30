import { Check, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import type { RecoveryLayoutProps, RecoveryProgressProps } from "../../types/recovery-page.types";

const steps = [Mail, Check, LockKeyhole];

export default function RecoveryLayout({ step, children }: RecoveryLayoutProps) {
  return <div data-step={step} className="mx-auto grid min-h-[560px] w-full max-w-screen-2xl items-center gap-10 px-4 py-10 md:grid-cols-2 md:gap-12 md:py-16 lg:gap-16 lg:px-8">
    <aside className="hidden text-center md:block">
      <div aria-hidden="true" className="relative mx-auto flex aspect-[1.6] w-full max-w-[620px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-green-50 via-green-50 to-gray-100 shadow-md">
        <span className="absolute left-[7%] top-[10%] size-24 rounded-full bg-green-100/60"/><span className="absolute right-[13%] top-[18%] size-16 rounded-full bg-green-100/70"/><span className="absolute bottom-[12%] right-[7%] size-28 rounded-full bg-green-100/50"/>
        <span className="absolute left-[34%] top-[36%] flex size-16 rotate-[-9deg] items-center justify-center rounded-xl bg-white text-green-600 shadow-lg"><Mail className="size-6"/></span>
        <span className="z-10 flex size-28 items-center justify-center rounded-2xl bg-white shadow-xl"><span className="flex size-20 items-center justify-center rounded-xl bg-green-100 text-green-600"><LockKeyhole className="size-10 fill-current"/></span></span>
        <span className="absolute right-[29%] top-[38%] flex size-16 rotate-[10deg] items-center justify-center rounded-xl bg-white text-green-600 shadow-lg"><ShieldCheck className="size-6"/></span>
        <span className="absolute bottom-[27%] left-1/2 flex -translate-x-1/2 gap-2"><i className="size-3 rounded-full bg-green-300"/><i className="size-3 rounded-full bg-green-500"/><i className="size-3 rounded-full bg-green-700"/></span>
      </div>
      <h1 className="mt-5 text-3xl leading-10 font-bold text-gray-800">Reset Your Password</h1>
      <p className="mx-auto mt-3 max-w-xl text-lg leading-7 text-gray-600">Don’t worry, it happens to the best of us. We’ll help you get back into your account in no time.</p>
      <div className="mt-5 flex flex-wrap justify-center gap-6 text-sm text-gray-500"><span className="flex items-center gap-2"><Mail className="size-4 text-green-600"/>Email Verification</span><span className="flex items-center gap-2"><ShieldCheck className="size-4 text-green-600"/>Secure Reset</span><span className="flex items-center gap-2"><LockKeyhole className="size-4 text-green-600"/>Encrypted</span></div>
    </aside>
    <section className="mx-auto w-full max-w-[620px] rounded-2xl bg-white px-5 py-8 shadow-lg sm:px-8 sm:py-10 md:px-10">
      <div className="text-center"><div aria-label="FreshCart" className="text-3xl font-bold"><span className="text-green-600">Fresh</span><span className="text-gray-900">Cart</span></div>{children}</div>
    </section>
  </div>;
}

export function RecoveryProgress({ step }: RecoveryProgressProps) {
  return <ol aria-label="Password reset progress" className="mx-auto mt-7 flex max-w-64 items-center justify-center">
    {steps.map((Icon, index) => { const number = index + 1; const complete = number < step; const active = number === step; return <li key={number} className="flex flex-1 items-center last:flex-none" aria-current={active ? "step" : undefined}><span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${active || complete ? "bg-green-600 text-white ring-4 ring-green-100" : "bg-gray-100 text-gray-400"}`}>{complete ? <Check className="size-4"/> : <Icon className="size-4"/>}</span>{number < 3 && <span className={`mx-2 h-0.5 flex-1 ${number < step ? "bg-green-600" : "bg-gray-200"}`}/>}</li>; })}
  </ol>;
}
