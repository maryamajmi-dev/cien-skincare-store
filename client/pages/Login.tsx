import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/shop/icons";

export default function Login() {
  const [mode, setMode] = useState<"login" | "create" | "forgot">("login");
  const [email, setEmail] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast(mode === "forgot" ? "If an account exists for this email, recovery details will be sent." : "Account services are not connected yet.");
  };

  const title = mode === "login" ? "Log in to your account" : mode === "create" ? "Create your account" : "Reset your password";

  return (
    <div className="grid lg:grid-cols-2">
      <div className="hidden min-h-[650px] overflow-hidden lg:block">
        <img src="/images/account-still.jpg" alt="CEIN. serum in a sunlit stone niche" className="size-full object-cover" />
      </div>
      <section className="flex min-h-[560px] items-center px-6 py-14 sm:px-10 lg:min-h-[840px] lg:px-[8%]">
        <div className="mx-auto w-full max-w-[545px]">
          <h1 className="font-display text-3xl">{title}</h1>
          <form onSubmit={submit} className="mt-7 space-y-5">
            <label className="flex items-center border-b border-foreground">
              <span className="sr-only">Email address</span>
              <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" className="h-[58px] min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-sand-400" />
              <button aria-label="Continue with email" type="submit" className="px-2"><ArrowRightIcon /></button>
            </label>
            {mode !== "forgot" && (
              <label className="flex items-center border-b border-foreground">
                <span className="sr-only">Password</span>
                <input required type="password" autoComplete={mode === "create" ? "new-password" : "current-password"} placeholder="Password" className="h-[58px] min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-sand-400" />
                <span aria-hidden="true" className="px-2"><ArrowRightIcon /></span>
              </label>
            )}
            {mode === "login" && <button type="button" onClick={() => setMode("forgot")} className="block w-full text-right text-sm text-muted-foreground hover:underline">Forgotten password?</button>}
            <Button type="submit" size="cta" className="h-16 w-full">{mode === "login" ? "Login" : mode === "create" ? "Create account" : "Send reset link"}</Button>
          </form>
          {mode === "login" ? (
            <div className="mt-8">
              <h2 className="font-display text-2xl">New to CEIN.?</h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">With an account, you can save products to your cabinet, view your order history and swiftly checkout using saved details.</p>
              <Button type="button" variant="outline" size="cta" className="mt-7 h-16 w-full justify-between" onClick={() => setMode("create")}>Create account <ArrowRightIcon /></Button>
            </div>
          ) : (
            <button type="button" onClick={() => setMode("login")} className="mt-8 underline">Back to login</button>
          )}
        </div>
      </section>
    </div>
  );
}
