import { lazy, Suspense, useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";
import SignInScreen from "@/components/sign-in-screen";

const WorkspaceOverview = lazy(() => import("@/components/workspace-overview"));
const authUrl = import.meta.env.VITE_NEON_AUTH_URL?.trim();
const authClient = authUrl
  ? import("@neon/auth").then(({ createAuthClient }) => createAuthClient(authUrl))
  : Promise.resolve(null);
type WorkspaceUser = {
  name?: string | null;
  email: string;
  image?: string | null;
};

function getErrorMessage(error: unknown, fallback: string) {
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string" &&
    error.message.trim()
  ) {
    return error.message;
  }

  return fallback;
}

export default function App() {
  const [user, setUser] = useState<WorkspaceUser | null>(null);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [submitting, setSubmitting] = useState<"email" | "google" | "signout" | null>(
    null,
  );
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      try {
        const client = await authClient;
        if (!client) return;

        const { data, error } = await client.getSession();
        if (!active) return;

        if (error) {
          setMessage(
            getErrorMessage(error, "Sesi tidak dapat diperiksa. Coba muat ulang."),
          );
        } else {
          setUser(data?.user ?? null);
        }
      } catch (error) {
        if (active) {
          setMessage(
            getErrorMessage(
              error,
              "Sesi tidak dapat diperiksa. Periksa koneksi Anda.",
            ),
          );
        }
      } finally {
        if (active) setSessionLoading(false);
      }
    }

    void restoreSession();
    return () => {
      active = false;
    };
  }, []);

  async function handleEmailSignIn(email: string, password: string) {
    setMessage(null);
    setSubmitting("email");

    try {
      const client = await authClient;
      if (!client) {
        setMessage("Neon Auth belum dikonfigurasi.");
        return;
      }

      const { error } = await client.signIn.email({ email, password });
      if (error) {
        setMessage(getErrorMessage(error, "Email atau kata sandi tidak valid."));
        return;
      }

      const session = await client.getSession();
      if (session.error) {
        setMessage(
          getErrorMessage(
            session.error,
            "Login berhasil, tetapi sesi belum dapat dimuat.",
          ),
        );
      } else if (session.data?.user) {
        setUser(session.data.user);
      } else {
        setMessage("Login belum dapat dikonfirmasi. Silakan coba lagi.");
      }
    } catch (error) {
      setMessage(
        getErrorMessage(
          error,
          "Login gagal. Periksa koneksi Anda dan coba lagi.",
        ),
      );
    } finally {
      setSubmitting(null);
    }
  }

  async function handleGoogleSignIn() {
    setMessage(null);
    setSubmitting("google");

    try {
      const client = await authClient;
      if (!client) {
        setMessage("Neon Auth belum dikonfigurasi.");
        return;
      }

      const { error } = await client.signIn.social({
        provider: "google",
        callbackURL: window.location.origin,
      });
      if (error) {
        setMessage(getErrorMessage(error, "Tidak dapat memulai login Google."));
      }
    } catch (error) {
      setMessage(
        getErrorMessage(
          error,
          "Login Google gagal dimulai. Coba beberapa saat lagi.",
        ),
      );
    } finally {
      setSubmitting(null);
    }
  }

  async function handleSignOut() {
    setMessage(null);
    setSubmitting("signout");

    try {
      const client = await authClient;
      if (!client) {
        setMessage("Neon Auth belum dikonfigurasi.");
        return;
      }

      const { error } = await client.signOut();
      if (error) {
        setMessage(getErrorMessage(error, "Tidak dapat keluar dari akun."));
        return;
      }
      setUser(null);
    } catch (error) {
      setMessage(getErrorMessage(error, "Tidak dapat keluar dari akun."));
    } finally {
      setSubmitting(null);
    }
  }

  if (user) {
    return (
      <Suspense
        fallback={
          <main className="grid min-h-svh place-items-center bg-background text-sm text-muted-foreground">
            <p className="flex items-center gap-2" role="status">
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              Memuat ruang kerja...
            </p>
          </main>
        }
      >
        <WorkspaceOverview
          user={user}
          message={message}
          signingOut={submitting === "signout"}
          onSignOut={() => void handleSignOut()}
        />
      </Suspense>
    );
  }

  return (
    <SignInScreen
      authConfigured={Boolean(authUrl)}
      sessionLoading={sessionLoading}
      pending={submitting === "email" || submitting === "google" ? submitting : null}
      message={message}
      onClearMessage={() => setMessage(null)}
      onEmailSignIn={handleEmailSignIn}
      onGoogleSignIn={handleGoogleSignIn}
    />
  );
}
