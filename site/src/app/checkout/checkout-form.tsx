"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/money";
import { shortName } from "@/lib/catalog-lite";
import { useBrowserValue } from "@/lib/use-browser-value";
import { PAYMENT_METHODS, SHIPPING, instalments } from "@/data/site";
import type { PickupPoint } from "@/lib/orders";
import { PickupPicker } from "@/components/pickup-picker";
import { estimate } from "@/lib/delivery";
import { assetsOf } from "@/lib/studio";
import { ChevronIcon, LockIcon } from "@/components/icons";
import { placeOrder, type CheckoutInput } from "./actions";

type Errors = Record<string, string>;

/** Checked when a field loses focus, so mistakes surface before Pay, not after. Mirrors actions.ts. */
const ON_BLUR: Record<string, (v: string) => string | null> = {
  email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? null : "Check your email address. It should look like name@example.com."),
  phone: (v) => (v.replace(/\D/g, "").length >= 9 ? null : "Enter a number we can reach you on, like 071 234 5678."),
  postalCode: (v) => (/^\d{4}$/.test(v) ? null : "South African postal codes have 4 digits."),
};

export const LAST_ORDER_KEY = "nitaglow-last-order";

export function CheckoutForm() {
  const { items, subtotal, ready, clear } = useCart();
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string | null>(null);
  const cancelled = useBrowserValue(() => new URLSearchParams(window.location.search).has("cancelled"), false);
  const [payment, setPayment] = useState<CheckoutInput["paymentMethod"]>("payfast");
  const [pending, startTransition] = useTransition();
  const [payfast, setPayfast] = useState<{ action: string; fields: [string, string][] } | null>(null);
  const payfastRef = useRef<HTMLFormElement>(null);
  const [methodId, setMethodId] = useState<string>(SHIPPING.methods[0].id);
  const [pickup, setPickup] = useState<PickupPoint | null>(null);
  const [near, setNear] = useState("");
  const shipping = SHIPPING.methods.find((m) => m.id === methodId) ?? SHIPPING.methods[0];
  const minute = useBrowserValue(() => Math.floor(Date.now() / 60000), 0);

  useEffect(() => {
    if (payfast) payfastRef.current?.submit();
  }, [payfast]);

  if (!ready) return <div className="mt-10 h-96 animate-pulse rounded-tile bg-paper" aria-busy="true" aria-label="Loading checkout" />;

  if (items.length === 0 && !pending && !payfast) {
    return (
      <div className="mt-10 max-w-xl">
        <p className="display text-2xl">Your bag is empty.</p>
        <p className="mt-2 text-ink-soft">Add products to your bag, then come back here to check out.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/shop" className="btn btn-primary whitespace-nowrap">Shop all products</Link>
          <Link href="/skin-concerns" className="btn btn-secondary whitespace-nowrap">Find your routine</Link>
        </div>
      </div>
    );
  }

  const checkField = (name: string, value: string) => {
    const msg = value.trim() ? ON_BLUR[name]?.(value.trim()) : null;
    if (msg) setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const clearError = (name: string) => {
    if (errors[name]) setErrors((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => k !== name)));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => (fd.get(k) ?? "").toString();
    const input: CheckoutInput = {
      lines: items.map((i) => ({ slug: i.slug, qty: i.qty })),
      customer: { firstName: v("firstName"), lastName: v("lastName"), email: v("email"), phone: v("phone") },
      shipping: { address1: v("address1"), address2: v("address2"), suburb: v("suburb"), city: v("city"), province: v("province"), postalCode: v("postalCode"), method: shipping.id },
      pickupPoint: shipping.kind === "point" && pickup ? pickup : undefined,
      notes: v("notes"),
      paymentMethod: payment,
      acceptTerms: fd.get("acceptTerms") === "on",
    };
    setMessage(null);
    startTransition(async () => {
      let res: Awaited<ReturnType<typeof placeOrder>>;
      try {
        res = await placeOrder(input);
      } catch {
        setMessage("We couldn't reach our checkout, so nothing was charged. Check your connection and try again.");
        return;
      }
      if (!res.ok) {
        setErrors(res.errors);
        setMessage(res.message);
        const first = Object.keys(res.errors)[0];
        if (first) document.querySelector<HTMLElement>(`[name="${first}"], #${first}`)?.focus();
        return;
      }
      sessionStorage.setItem(
        LAST_ORDER_KEY,
        JSON.stringify({ id: res.orderId, total: res.total, method: payment, email: input.customer.email, firstName: input.customer.firstName, items: items.map((i) => ({ slug: i.slug, name: i.product.name, qty: i.qty, lineTotal: i.lineTotal })) }),
      );
      if (res.redirect) {
        if (res.redirect.startsWith("/")) {
          clear();
          router.push(res.redirect);
        } else window.location.assign(res.redirect);
      } else if (res.payfast) {
        setPayfast(res.payfast);
      } else {
        clear();
        router.push(`/checkout/complete?order=${res.orderId}`);
      }
    });
  };

  const total = subtotal + shipping.price;
  const summaryList = (
    <>
      <ul className="divide-y divide-line">
        {items.map((i) => (
          <li key={i.slug} className="flex items-center gap-4 py-3">
            <span className="relative size-14 shrink-0 overflow-hidden rounded-tile border border-line bg-white">
              <Image src={assetsOf(i.slug).cutout} alt="" fill sizes="56px" className="object-contain object-bottom p-0.5" />
              <span className="absolute -right-0 -top-0 grid size-5 place-items-center rounded-bl-md bg-ink text-[0.7rem] font-semibold text-white">{i.qty}</span>
            </span>
            <span className="flex-1 text-sm font-medium leading-snug">{shortName(i.product.name)}</span>
            <span className="text-sm font-semibold tabular-nums">{money(i.lineTotal)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-4 grid gap-2 border-t border-line pt-4 text-sm">
        <div className="flex justify-between"><dt className="text-ink-soft">Subtotal</dt><dd className="tabular-nums">{money(subtotal)}</dd></div>
        <div className="flex justify-between"><dt className="text-ink-soft">Delivery</dt><dd>{shipping.price === 0 ? "Free" : money(shipping.price)}</dd></div>
        <div className="mt-2 flex items-baseline justify-between border-t border-line pt-3">
          <dt className="font-semibold">Total</dt>
          <dd className="display text-2xl tabular-nums">{money(total)}</dd>
        </div>
      </dl>
    </>
  );

  return (
    <>
      {/* Mobile: the total stays visible from the first field. */}
      <details className="group mt-6 rounded-tile bg-paper lg:hidden">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <span className="group-open:hidden">Show order summary</span>
            <span className="hidden group-open:inline">Hide order summary</span>
            <ChevronIcon width={16} height={16} className="transition-transform duration-[var(--duration-fast)] group-open:rotate-180" />
          </span>
          <span className="display text-xl tabular-nums">{money(total)}</span>
        </summary>
        <div className="px-4 pb-4">{summaryList}</div>
      </details>
      {cancelled && (
        <p className="mt-6 rounded-tile border border-line bg-paper p-4 text-sm" role="status">
          Payment was cancelled, and you haven&apos;t been charged. Your bag is saved. Choose a payment method below to try again.
        </p>
      )}
      <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="grid content-start gap-10 lg:col-span-7">
          <Section title="Contact details">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field name="email" label="Email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} hint="For your order confirmation. No account needed." className="sm:col-span-2" errors={errors} onClear={clearError} onCheck={checkField} />
              <Field name="firstName" label="First name" autoComplete="given-name" autoCapitalize="words" errors={errors} onClear={clearError} />
              <Field name="lastName" label="Last name" autoComplete="family-name" autoCapitalize="words" errors={errors} onClear={clearError} />
              <Field name="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" hint="So the courier can reach you on delivery day." className="sm:col-span-2" errors={errors} onClear={clearError} onCheck={checkField} />
            </div>
          </Section>

          <Section title="Delivery">
            <fieldset>
              <legend className="mb-2 text-sm font-bold">How should it reach you?</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {SHIPPING.methods.map((m) => {
                  const est = minute ? estimate(m.id, new Date(minute * 60000)) : null;
                  return (
                    <label key={m.id} className={`flex cursor-pointer gap-3 rounded-tile border bg-paper p-4 transition-colors ${methodId === m.id ? "border-ink" : "border-line [@media(hover:hover)]:hover:border-muted"}`}>
                      <input type="radio" name="shippingMethod" value={m.id} checked={methodId === m.id} onChange={() => setMethodId(m.id)} className="mt-1 size-5 shrink-0 accent-[var(--color-ink)]" />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="font-bold leading-snug">{m.label}</span>
                          <span className="font-bold tabular-nums">{money(m.price)}</span>
                        </span>
                        <span className="block text-xs font-semibold text-ink-soft">{m.carrier}</span>
                        <span className="mt-1 block text-sm text-ink">
                          {m.kind === "point" ? "Ready" : "Arrives"} {est ? est.label : `in ${m.days[0]}–${m.days[1]} business days`}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
              <p className="mt-2 text-sm text-ink-soft">{shipping.detail}</p>
              <p className="mt-1 text-xs text-muted">Dates count South African business days and skip public holidays.</p>
            </fieldset>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {shipping.kind === "door" && (
                <>
                  <Field name="address1" label="Street address" autoComplete="address-line1" autoCapitalize="words" className="sm:col-span-2" errors={errors} onClear={clearError} />
                  <Field name="address2" label="Apartment, complex or business (optional)" autoComplete="address-line2" className="sm:col-span-2" errors={errors} onClear={clearError} />
                  <Field name="suburb" label="Suburb (optional)" autoComplete="address-level3" autoCapitalize="words" errors={errors} onClear={clearError} />
                </>
              )}
              <Field name="city" label={shipping.kind === "door" ? "Town or city" : "Your town or suburb"} autoComplete="address-level2" autoCapitalize="words" errors={errors} onClear={clearError} onBlur={(e) => setNear(e.currentTarget.value)} />
              <div>
                <label htmlFor="province" className="mb-1.5 block text-sm font-medium">Province</label>
                <select id="province" name="province" defaultValue="" autoComplete="address-level1" className="field" aria-invalid={!!errors.province} aria-describedby={errors.province ? "province-error" : undefined} onChange={() => clearError("province")}>
                  <option value="" disabled>Choose a province</option>
                  {SHIPPING.provinces.map(([code, name]) => (
                    <option key={code} value={code}>{name}</option>
                  ))}
                </select>
                {errors.province && <p id="province-error" className="mt-1.5 text-sm text-alert">{errors.province}</p>}
              </div>
              {shipping.kind === "door" && (
                <Field name="postalCode" label="Postal code" inputMode="numeric" pattern="[0-9]*" autoComplete="postal-code" maxLength={4} enterKeyHint="done" errors={errors} onClear={clearError} onCheck={checkField} />
              )}
            </div>
            {shipping.kind === "point" && (
              <PickupPicker
                provider={shipping.id as "pudo" | "pargo"}
                near={near}
                value={pickup}
                onChange={(p) => {
                  setPickup(p);
                  clearError("pickupPoint");
                }}
                error={errors.pickupPoint}
              />
            )}
          </Section>

          <Section title="Payment">
            <fieldset>
              <legend className="sr-only">Payment method</legend>
              <div className="grid gap-3">
                {PAYMENT_METHODS.map((m) => (
                  <label key={m.id} className={`flex cursor-pointer gap-4 rounded-tile border bg-paper p-4 transition-colors ${payment === m.id ? "border-ink" : "border-line hover:border-muted"}`}>
                    <input type="radio" name="paymentMethod" value={m.id} checked={payment === m.id} onChange={() => setPayment(m.id)} className="mt-1 size-5 accent-[var(--color-ink)]" />
                    <span className="min-w-0">
                      <span className="block font-semibold">{m.label}</span>
                      <span className="mt-0.5 block text-sm text-ink-soft">{m.detail}</span>
                      {m.id === "payjustnow" && payment === "payjustnow" && <PayPlan total={total} />}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </Section>

          <Section title="Order notes (optional)">
            <label htmlFor="notes" className="sr-only">Order notes</label>
            <textarea id="notes" name="notes" rows={3} className="field" placeholder="Delivery instructions, or anything we should know about your skin." />
          </Section>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5" aria-labelledby="summary-heading">
          <div className="rounded-tile bg-paper p-6 lg:sticky lg:top-24">
            <h2 id="summary-heading" className="text-lg font-semibold"><span className="lg:hidden">Review and pay</span><span className="hidden lg:inline">Order summary</span></h2>
            <div className="mt-4 hidden lg:block">{summaryList}</div>
            <div className="mt-3 flex items-baseline justify-between gap-4 lg:hidden">
              <span className="text-sm text-ink-soft">{shipping.price === 0 ? "Total, with free delivery" : "Total, with delivery"}</span>
              <span className="display text-2xl tabular-nums">{money(total)}</span>
            </div>

            <label className="mt-6 flex cursor-pointer items-start gap-3 py-1 text-sm">
              <input type="checkbox" name="acceptTerms" className="mt-0.5 size-5 shrink-0 accent-[var(--color-ink)]" aria-invalid={!!errors.acceptTerms} aria-describedby={errors.acceptTerms ? "acceptTerms-error" : undefined} onChange={() => clearError("acceptTerms")} />
              <span>
                I&apos;ve read the product cautions, including the pregnancy warnings for vitamin A and salicylic acid, and the{" "}
                <Link href="/returns" className="link" target="_blank">delivery and returns terms</Link>.
              </span>
            </label>
            {errors.acceptTerms && <p id="acceptTerms-error" className="mt-1.5 text-sm text-alert">{errors.acceptTerms}</p>}

            {message && (
              <p className="mt-4 rounded-tile bg-[#fbeceb] p-3 text-sm text-alert" role="alert">
                {message}
              </p>
            )}

            <button type="submit" disabled={pending || !!payfast} aria-busy={pending || !!payfast} className="btn btn-primary mt-5 w-full">
              {payment !== "eft" && !pending && !payfast && <LockIcon width={16} height={16} />}
              {(pending || payfast) && <span className="checkout-progress" aria-hidden />}
              {payfast ? "Opening PayFast…" : pending ? "Placing your order…" : payment === "payjustnow" ? `Pay ${money(instalments(total).first)} today with PayJustNow` : payment === "eft" ? `Place order · ${money(total)}` : `Pay ${money(total)} securely`}
            </button>
            <p className="mt-3 text-center text-xs leading-relaxed text-muted">
              {payment === "eft"
                ? "We'll email our banking details and your order number. Your order ships once the payment clears."
                : payment === "payjustnow"
                  ? "You'll finish on PayJustNow's secure page. Your order ships once the first payment clears."
                  : payment === "payflex"
                    ? "You'll finish on PayFast's secure page: choose Payflex there. We never see your card details."
                    : "You'll finish on PayFast's secure page. We never see or store your card details."}
            </p>
          </div>
        </aside>
      </form>

      {payfast && (
        <form ref={payfastRef} action={payfast.action} method="post" className="hidden">
          {payfast.fields.map(([k, v]) => (
            <input key={k} type="hidden" name={k} value={v} />
          ))}
        </form>
      )}
    </>
  );
}

/** The three PayJustNow payments, so the shopper sees exactly what leaves their account and when. */
function PayPlan({ total }: { total: number }) {
  const { first, each } = instalments(total);
  const rows = [
    ["Today", first],
    ["Next payday", each],
    ["Month after", each],
  ] as const;
  return (
    <span className="mt-3 grid grid-cols-3 gap-2" aria-label="Your payment plan">
      {rows.map(([when, amt], i) => (
        <span key={when} className={`rounded-[0.75rem] border px-2.5 py-2 ${i === 0 ? "border-ink bg-white" : "border-line"}`}>
          <span className="block text-[0.6875rem] text-ink-soft">{when}</span>
          <span className="block text-sm font-bold tabular-nums">{money(amt)}</span>
        </span>
      ))}
    </span>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Field({
  name,
  label,
  hint,
  errors,
  onClear,
  className = "",
  onCheck,
  ...rest
}: { name: string; label: string; hint?: string; errors: Errors; onClear: (n: string) => void; onCheck?: (n: string, v: string) => void; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const err = errors[name];
  const describedBy = [err && `${name}-error`, hint && `${name}-hint`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={name} name={name} className="field" enterKeyHint="next" aria-invalid={!!err} aria-describedby={describedBy} onInput={() => onClear(name)} onBlur={(e) => onCheck?.(name, e.currentTarget.value)} {...rest} />
      {err ? (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-alert">{err}</p>
      ) : (
        hint && <p id={`${name}-hint`} className="mt-1.5 text-xs text-muted">{hint}</p>
      )}
    </div>
  );
}
