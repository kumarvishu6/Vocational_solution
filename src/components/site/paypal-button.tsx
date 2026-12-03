"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { company, paypal } from "@/data/vc";

type HostedSdk = { HostedButtons: (o: { hostedButtonId: string }) => { render: (el: HTMLElement) => Promise<void> } };

let sdk: Promise<HostedSdk> | null = null;

function loadSdk(): Promise<HostedSdk> {
  sdk ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://www.paypal.com/sdk/js?client-id=${paypal.clientId}&components=hosted-buttons&enable-funding=venmo&currency=USD`;
    script.async = true;
    script.dataset.namespace = "paypalHosted";
    script.onload = () => resolve((window as unknown as { paypalHosted: HostedSdk }).paypalHosted);
    script.onerror = () => {
      sdk = null;
      reject(new Error("PayPal could not load."));
    };
    document.head.appendChild(script);
  });
  return sdk;
}

/** Her PayPal payment button: PayPal, Venmo, and debit or credit card. */
export function PayPalButton({ buttonId }: { buttonId: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    loadSdk()
      .then((paypalSdk) => {
        if (cancelled || !container.current) return;
        container.current.innerHTML = "";
        return paypalSdk.HostedButtons({ hostedButtonId: buttonId }).render(container.current);
      })
      .then(() => !cancelled && setState("ready"))
      .catch(() => !cancelled && setState("error"));
    return () => {
      cancelled = true;
    };
  }, [buttonId]);

  return (
    <div>
      {state === "loading" && (
        <p className="flex items-center justify-center gap-2 py-8 text-sm text-ink-500">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading secure payment…
        </p>
      )}
      {state === "error" && (
        <p className="rounded-md bg-amaranth-100 px-4 py-3 text-sm text-amaranth-600">
          Secure payment could not load. Please refresh the page, or call {company.phone} to pay by phone.
        </p>
      )}
      {/* isolate keeps PayPal's frames below the site's sticky bars. */}
      <div ref={container} className="paypal-hosted isolate" />
    </div>
  );
}
