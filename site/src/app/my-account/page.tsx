import type { Metadata } from "next";
import { AccountView } from "./account-view";

export const metadata: Metadata = { title: "My account", robots: { index: false } };

export default function AccountPage() {
  return (
    <div className="container-x max-w-4xl pb-24 pt-12 lg:pt-16">
      <h1 className="display text-[clamp(2.75rem,6vw,5rem)]">My account</h1>
      <AccountView />
    </div>
  );
}
