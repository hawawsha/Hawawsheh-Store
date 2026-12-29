"use client";

import { useEffect, useRef, useState } from "react";
import { Phone, PhoneOff } from "lucide-react";

const KEY = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY;
const ASSISTANT = process.env.NEXT_PUBLIC_VAPI_CUSTOMER_ASSISTANT_ID;

export function VoiceCall() {
  const vapiRef = useRef(null);
  const [state, setState] = useState("idle"); // idle | connecting | active

  useEffect(() => () => { vapiRef.current?.stop(); }, []);

  if (!KEY || !ASSISTANT) return null;

  async function toggle() {
    if (state !== "idle") {
      vapiRef.current?.stop();
      setState("idle");
      return;
    }
    setState("connecting");
    try {
      if (!vapiRef.current) {
        const { default: Vapi } = await import("@vapi-ai/web");
        const vapi = new Vapi(KEY);
        vapi.on("call-start", () => setState("active"));
        vapi.on("call-end", () => setState("idle"));
        vapi.on("error", () => setState("idle"));
        vapiRef.current = vapi;
      }
      await vapiRef.current.start(ASSISTANT);
    } catch (error) {
      console.error("Voice call error:", error);
      setState("idle");
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={state === "idle" ? "اتصل بالمساعد" : "إنهاء المكالمة"}
      className={`fixed bottom-24 end-4 z-40 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-xl ${
        state === "idle" ? "bg-brand-gradient" : "bg-red-600"
      } ${state === "connecting" ? "animate-pulse" : ""}`}
    >
      {state === "idle" ? <Phone className="h-6 w-6" /> : <PhoneOff className="h-6 w-6" />}
    </button>
  );
}
