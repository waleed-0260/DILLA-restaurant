"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, CalendarCheck, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormLabel } from "@/components/ui/label";

interface ReserveFormData {
  name: string;
  phone: string;
  date: string;
  time: string;
  partySize: string;
  notes: string;
}

const TIME_SLOTS = [
  "10:00", "11:00", "12:00", "13:00", "14:00",
  "15:00", "16:00", "17:00", "18:00", "19:00",
  "20:00", "21:00", "22:00", "23:00", "00:00",
  "01:00",
] as const;

const PARTY_SIZES = ["1–2", "3–4", "5–6", "7–10", "10+"] as const;

function todayMin() {
  const d = new Date();
  return d.toISOString().split("T")[0];
}

export function ReserveForm() {
  const [form, setForm] = useState<ReserveFormData>({
    name: "",
    phone: "",
    date: "",
    time: "",
    partySize: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function set(field: keyof ReserveFormData, value: string) {
    setForm((p) => ({ ...p, [field]: value }));
  }

  // TODO: wire up to real backend / reservation system
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    setLoading(false);
  }

  const isValid =
    form.name && form.phone && form.date && form.time && form.partySize;

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="flex flex-col items-center justify-center text-center gap-6 py-12"
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-dilla-green/10">
            <CheckCircle className="size-10 text-dilla-green" />
          </div>
          <div>
            <h2 className="font-heading text-3xl font-extrabold text-dilla-charcoal mb-2">
              Table Reserved!
            </h2>
            <p className="text-dilla-charcoal-light">
              We&apos;ll see you on{" "}
              <strong className="text-dilla-charcoal">
                {new Date(form.date).toLocaleDateString("en-MY", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
              </strong>{" "}
              at <strong className="text-dilla-charcoal">{form.time}</strong>.
            </p>
          </div>
          <div className="w-full max-w-sm rounded-2xl bg-dilla-cream-dark border border-dilla-charcoal/10 p-6 text-left space-y-2">
            <div className="flex items-center gap-3">
              <Users className="size-4 text-dilla-yellow" />
              <span className="text-sm text-dilla-charcoal">
                Party size: <strong>{form.partySize}</strong>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <CalendarCheck className="size-4 text-dilla-yellow" />
              <span className="text-sm text-dilla-charcoal">
                Name: <strong>{form.name}</strong> · {form.phone}
              </span>
            </div>
          </div>
          <p className="text-xs text-dilla-charcoal/40 max-w-xs">
            {/* TODO: wire up to real backend / reservation system */}
            This is a simulated confirmation. We&apos;ll contact you on{" "}
            {form.phone} to confirm.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setForm({
                name: "",
                phone: "",
                date: "",
                time: "",
                partySize: "",
                notes: "",
              });
            }}
            className="rounded-xl bg-dilla-yellow px-7 py-3 text-sm font-bold text-dilla-charcoal hover:bg-dilla-yellow-dark transition-colors"
          >
            Make Another Booking
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-5 max-w-lg mx-auto"
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <FormLabel htmlFor="res-name">Full Name</FormLabel>
              <Input
                id="res-name"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="Ahmad Ridhwan"
                required
                autoComplete="name"
              />
            </div>
            <div>
              <FormLabel htmlFor="res-phone">Phone Number</FormLabel>
              <Input
                id="res-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                placeholder="+60 12-345 6789"
                required
                autoComplete="tel"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <FormLabel htmlFor="res-date">Date</FormLabel>
              <Input
                id="res-date"
                type="date"
                value={form.date}
                min={todayMin()}
                onChange={(e) => set("date", e.target.value)}
                required
              />
            </div>
            <div>
              <FormLabel htmlFor="res-time">Arrival Time</FormLabel>
              <select
                id="res-time"
                value={form.time}
                onChange={(e) => set("time", e.target.value)}
                required
                className="flex h-11 w-full rounded-xl border border-dilla-charcoal/20 bg-white px-4 py-2 text-sm text-dilla-charcoal focus:outline-none focus:ring-2 focus:ring-dilla-yellow focus:border-dilla-yellow transition-shadow appearance-none"
              >
                <option value="">Select time</option>
                {TIME_SLOTS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-dilla-charcoal/40">
                We&apos;re open 10:00 AM – 2:00 AM
              </p>
            </div>
          </div>

          {/* Party size */}
          <div>
            <FormLabel htmlFor="res-party">Party Size</FormLabel>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Party size">
              {PARTY_SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => set("partySize", size)}
                  className={`rounded-xl border-2 px-4 py-2 text-sm font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-dilla-yellow ${
                    form.partySize === size
                      ? "border-dilla-yellow bg-dilla-yellow text-dilla-charcoal"
                      : "border-dilla-charcoal/15 text-dilla-charcoal-light hover:border-dilla-yellow/60"
                  }`}
                  aria-pressed={form.partySize === size}
                >
                  <Users className="size-3.5 inline mr-1.5" />
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <FormLabel htmlFor="res-notes">Special Requests (optional)</FormLabel>
            <Textarea
              id="res-notes"
              value={form.notes}
              onChange={(e) => set("notes", e.target.value)}
              placeholder="High chair needed, birthday celebration, wheelchair access…"
            />
          </div>

          <div className="rounded-2xl bg-dilla-yellow/15 border border-dilla-yellow/30 p-4 text-sm text-dilla-charcoal/70">
            <strong className="text-dilla-charcoal">Walk-ins welcome</strong> —
            reservations are mainly for groups of 5+. We&apos;ll do our best to
            hold your table for up to 15 minutes.
          </div>

          <button
            type="submit"
            disabled={!isValid || loading}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-dilla-red px-8 py-4 text-base font-bold text-white hover:bg-dilla-red-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-dilla-red/40"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                  className="block h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                />
                Reserving…
              </span>
            ) : (
              <>
                <CalendarCheck className="size-4" />
                Confirm Reservation
              </>
            )}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
