"use client";

import { useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { CreditCard, Loader2, LogIn, LogOut, Sparkles } from "lucide-react";
import {
  isFirebaseClientConfigured,
  signInWithGooglePopup,
  signOutFirebase,
  subscribeAuthUser,
} from "@/lib/firebase/client";
import type { Locale } from "@/lib/i18n/dictionaries";

interface AuthCheckoutControlsProps {
  locale: Locale;
}

const LABELS: Record<
  Locale,
  {
    signIn: string;
    signOut: string;
    unlockPro: string;
    proActive: string;
    checkoutError: string;
  }
> = {
  en: {
    signIn: "Sign in",
    signOut: "Sign out",
    unlockPro: "Pro · $9 Test",
    proActive: "Pro Test Active",
    checkoutError: "Stripe Test Checkout is unavailable yet.",
  },
  ru: {
    signIn: "Войти",
    signOut: "Выйти",
    unlockPro: "Pro · $9 Тест",
    proActive: "Pro Тест активен",
    checkoutError: "Тестовая оплата Stripe пока не настроена.",
  },
  kk: {
    signIn: "Кіру",
    signOut: "Шығу",
    unlockPro: "Pro · $9 Тест",
    proActive: "Pro Тест қосулы",
    checkoutError: "Stripe тест төлемі әзірге қолжетімсіз.",
  },
  zh: {
    signIn: "登录",
    signOut: "退出",
    unlockPro: "Pro · $9 测试",
    proActive: "Pro 测试版已激活",
    checkoutError: "Stripe 测试支付暂未配置。",
  },
  es: {
    signIn: "Entrar",
    signOut: "Salir",
    unlockPro: "Pro · $9 Test",
    proActive: "Pro Test activo",
    checkoutError: "Stripe Checkout de prueba aún no está listo.",
  },
};

export function AuthCheckoutControls({ locale }: AuthCheckoutControlsProps) {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseReady, setFirebaseReady] = useState(false);
  const [proUnlocked, setProUnlocked] = useState(false);
  const [loadingCheckout, setLoadingCheckout] = useState(false);
  const [loadingAuth, setLoadingAuth] = useState(false);
  const [errNotice, setErrNotice] = useState<string | null>(null);

  const l = LABELS[locale];

  useEffect(() => {
    setFirebaseReady(isFirebaseClientConfigured());
    const unsub = subscribeAuthUser((u) => setUser(u));

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("checkout") === "success") {
        setProUnlocked(true);
      }
    }
    return unsub;
  }, []);

  const handleSignIn = async () => {
    setErrNotice(null);
    setLoadingAuth(true);
    try {
      await signInWithGooglePopup();
    } catch {
      setErrNotice("Google sign-in canceled or blocked by popup settings.");
    } finally {
      setLoadingAuth(false);
    }
  };

  const handleCheckout = async () => {
    setErrNotice(null);
    setLoadingCheckout(true);
    try {
      const returnPath =
        typeof window !== "undefined" ? window.location.pathname : "/";
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uid: user?.uid,
          email: user?.email ?? undefined,
          locale,
          returnPath,
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setErrNotice(data.error ?? l.checkoutError);
        return;
      }
      window.location.href = data.url;
    } catch {
      setErrNotice(l.checkoutError);
    } finally {
      setLoadingCheckout(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      {proUnlocked ? (
        <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-emerald-800">
          <Sparkles className="h-3 w-3" />
          <span>{l.proActive}</span>
        </span>
      ) : (
        <button
          type="button"
          onClick={handleCheckout}
          disabled={loadingCheckout}
          title="Test card: 4242 4242 4242 4242"
          className="hidden items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-indigo-700 transition hover:bg-indigo-100 disabled:opacity-60 sm:inline-flex"
        >
          {loadingCheckout ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : (
            <CreditCard className="h-3 w-3" />
          )}
          <span>{l.unlockPro}</span>
        </button>
      )}

      {firebaseReady && (
        user ? (
          <button
            type="button"
            onClick={() => void signOutFirebase()}
            title={`${user.email ?? user.uid} — ${l.signOut}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
          >
            <span className="max-w-[96px] truncate font-mono text-[11px]">
              {user.email?.split("@")[0] ?? "User"}
            </span>
            <LogOut className="h-3 w-3 text-zinc-400" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSignIn}
            disabled={loadingAuth}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 disabled:opacity-60"
          >
            {loadingAuth ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <LogIn className="h-3 w-3 text-indigo-600" />
            )}
            <span className="hidden md:inline">{l.signIn}</span>
          </button>
        )
      )}

      {errNotice && (
        <span className="sr-only" role="alert">
          {errNotice}
        </span>
      )}
    </div>
  );
}
