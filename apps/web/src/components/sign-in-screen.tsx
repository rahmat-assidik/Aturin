import { useState, type FormEvent } from "react";
import {
  Eye,
  EyeOff,
  LoaderCircle,
} from "lucide-react";
import { AturinWordmark } from "@/components/aturin-wordmark";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

type SignInScreenProps = {
  authConfigured: boolean;
  sessionLoading: boolean;
  pending: "email" | "google" | null;
  message: string | null;
  onClearMessage: () => void;
  onEmailSignIn: (email: string, password: string) => Promise<void>;
  onGoogleSignIn: () => Promise<void>;
};

function GoogleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="size-4">
      <path
        fill="#4285F4"
        d="M47.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h13.52c-.58 2.96-2.26 5.48-4.82 7.18l7.76 6.03c4.53-4.18 7.52-10.32 7.52-17.68Z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.76-6.03c-2.13 1.43-4.86 2.28-8.14 2.28-6.26 0-11.57-4.22-13.47-9.91l-8.02 6.19C6.46 42.62 14.57 48 24 48Z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.54a14.4 14.4 0 0 1 0-9.08l-8.02-6.19a24 24 0 0 0 0 21.46l8.02-6.19Z"
      />
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.57 0 6.46 5.38 2.51 13.27l8.02 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
      />
    </svg>
  );
}

export default function SignInScreen({
  authConfigured,
  sessionLoading,
  pending,
  message,
  onClearMessage,
  onEmailSignIn,
  onGoogleSignIn,
}: SignInScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const busy = sessionLoading || pending !== null;

  function submitEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void onEmailSignIn(email, password);
  }

  return (
    <div className="sign-in-shell min-h-svh bg-background">
      <aside className="sign-in-aside hidden flex-col justify-between border-r bg-muted/40 lg:flex">
        <a
          href="/"
          className="inline-flex w-fit items-center"
          aria-label="Aturin"
        >
          <AturinWordmark />
        </a>

        <div className="sign-in-aside-content my-auto py-16">
          <div className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            Aturin · Manajemen proyek
          </div>
          <h2 className="max-w-[440px] text-3xl leading-9 font-semibold">
            Rencana lebih tertata. Proyek lebih terarah.
          </h2>
          <p className="mt-3 max-w-[390px] text-sm leading-5 text-muted-foreground">
            Satukan rencana, tugas, dan progres dalam satu ruang kerja yang jelas.
          </p>

          <div
            className="sign-in-visual relative mt-12 aspect-[1.4] w-full max-w-[500px] overflow-hidden rounded-md border bg-background p-4 shadow-sm"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-muted/30" />
            <div className="absolute inset-4 grid min-h-0 grid-cols-[1.1fr_0.9fr] gap-3">
              <div className="flex min-h-0 flex-col gap-3">
                <div className="min-h-0 flex-1 rounded-md border bg-background p-4">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-primary/70" />
                    <span className="h-2 w-24 rounded-full bg-foreground/15" />
                  </div>
                  <div className="mt-5 space-y-3">
                    <div className="h-2 w-full rounded-full bg-muted" />
                    <div className="h-2 w-4/5 rounded-full bg-muted" />
                    <div className="h-2 w-3/5 rounded-full bg-muted" />
                  </div>
                  <div className="mt-5 flex gap-2">
                    <span className="h-5 w-12 rounded-sm bg-primary/10" />
                    <span className="h-5 w-16 rounded-sm bg-muted" />
                  </div>
                </div>
                <div className="flex h-12 items-center gap-3 rounded-md border bg-background px-4">
                  <span className="size-5 rounded-full border-2 border-primary/30" />
                  <span className="h-2 flex-1 rounded-full bg-muted" />
                  <span className="size-2 rounded-full bg-primary/50" />
                </div>
              </div>
              <div className="flex min-h-0 flex-col gap-3">
                <div className="rounded-md border bg-background p-4">
                  <div className="flex items-center justify-between">
                    <span className="h-2 w-16 rounded-full bg-foreground/15" />
                    <span className="size-5 rounded-sm bg-primary/10" />
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <span className="h-5 rounded-sm bg-muted" />
                    <span className="h-5 rounded-sm bg-primary/10" />
                    <span className="h-5 rounded-sm bg-muted" />
                    <span className="h-5 rounded-sm bg-primary/10" />
                    <span className="h-5 rounded-sm bg-muted" />
                    <span className="h-5 rounded-sm bg-muted" />
                  </div>
                </div>
                <div className="flex min-h-0 flex-1 flex-col justify-end rounded-md border bg-background p-4">
                  <div className="flex items-end gap-2">
                    <span className="h-8 flex-1 rounded-t-sm bg-primary/15" />
                    <span className="h-12 flex-1 rounded-t-sm bg-primary/25" />
                    <span className="h-9 flex-1 rounded-t-sm bg-primary/40" />
                    <span className="h-16 flex-1 rounded-t-sm bg-primary/70" />
                  </div>
                  <div className="mt-3 h-px bg-border" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="sign-in-aside-footer text-sm text-muted-foreground">
          Rencanakan dengan jelas, kerjakan dengan tenang.
        </p>
      </aside>

      <div className="sign-in-panel flex min-h-svh min-w-0 flex-col">
        <header className="sign-in-header flex h-14 items-center border-b bg-background px-5 sm:px-7 lg:hidden">
          <a
            href="/"
            className="inline-flex items-center"
            aria-label="Aturin"
          >
            <AturinWordmark />
          </a>
        </header>

        <main className="sign-in-main flex flex-1 items-center justify-center px-4 py-10">
          <section className="sign-in-content w-full max-w-[400px]">
            <div className="mb-6">
              <h1 className="mt-2 text-3xl leading-9 font-semibold">
                Masuk ke Aturin
              </h1>
              <p className="mt-2 text-sm leading-5 text-muted-foreground">
                Gunakan akun Anda untuk melanjutkan ke ruang kerja.
              </p>
            </div>

            <Card className="sign-in-card rounded-md border bg-background shadow-none">
              <CardHeader className="sr-only">
                <CardTitle>Masuk ke Aturin</CardTitle>
                <CardDescription>
                  Masuk dengan Google atau email dan kata sandi.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5 p-5 sm:p-6">
                {!authConfigured && (
                  <div
                    className="rounded-md border border-amber-400/30 bg-amber-400/10 px-3 py-2.5 text-sm text-amber-200"
                    role="status"
                  >
                    Neon Auth belum dikonfigurasi. Atur{" "}
                    <code className="font-semibold">VITE_NEON_AUTH_URL</code>.
                  </div>
                )}

                {message && (
                  <div
                    className="rounded-md border border-destructive/25 bg-destructive/5 px-3 py-2.5 text-sm text-destructive"
                    role="alert"
                  >
                    {message}
                  </div>
                )}

                {sessionLoading && (
                  <p
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                    role="status"
                  >
                    <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                    Memeriksa sesi...
                  </p>
                )}

                <Button
                  type="button"
                  variant="outline"
                  className="h-8 w-full rounded-md bg-background"
                  onClick={() => void onGoogleSignIn()}
                  disabled={!authConfigured || busy}
                >
                  {pending === "google" ? (
                    <LoaderCircle className="animate-spin" aria-hidden="true" />
                  ) : (
                    <GoogleMark />
                  )}
                  Masuk dengan Google
                </Button>

                <div className="flex items-center gap-3">
                  <Separator className="flex-1" />
                  <span className="text-sm leading-5 text-muted-foreground">
                    atau email
                  </span>
                  <Separator className="flex-1" />
                </div>

                <form className="space-y-4" onSubmit={submitEmail}>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-semibold leading-5">
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="username"
                      placeholder="nama@email.com"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        onClearMessage();
                      }}
                      className="h-8 rounded-md bg-background leading-3"
                      required
                      disabled={!authConfigured || busy}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="password"
                      className="font-semibold leading-5"
                    >
                      Kata sandi
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        name="password"
                        type={passwordVisible ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="Masukkan kata sandi"
                        value={password}
                        onChange={(event) => {
                          setPassword(event.target.value);
                          onClearMessage();
                        }}
                        className="h-8 rounded-md bg-background pr-11 leading-3"
                        required
                        disabled={!authConfigured || busy}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={
                          passwordVisible
                            ? "Sembunyikan kata sandi"
                            : "Tampilkan kata sandi"
                        }
                        className="absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground"
                        onClick={() =>
                          setPasswordVisible((visible) => !visible)
                        }
                        disabled={!authConfigured || busy}
                      >
                        {passwordVisible ? (
                          <EyeOff aria-hidden="true" />
                        ) : (
                          <Eye aria-hidden="true" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    className="h-8 w-full rounded-md"
                    disabled={!authConfigured || busy}
                  >
                    {pending === "email" ? (
                      <LoaderCircle className="animate-spin" aria-hidden="true" />
                    ) : (
                      "Masuk"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
            <p className="mt-5 text-center text-sm text-muted-foreground">
              Aturin · Manajemen proyek
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
