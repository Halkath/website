"use client";

import { useState } from "react";

const rules = [
  { title: "Introduction", body: ["By opening a ticket, participating in a Middleman (MM) or Exchange transaction, or using any RainyDay service, you acknowledge that you have read, understood, and agreed to these Terms."] },
  { title: "Services", body: ["RainyDay provides Middleman and Exchange services for deals above $1. Transactions must use the official RainyDay ticket system or an officially approved channel.", "Deals conducted through private DMs, outside the server, or directly with staff are not protected by RainyDay and are not eligible for refunds or support. Verify any request to move a transaction outside the official system through the server first. RainyDay is not responsible for losses from transactions conducted outside that system."] },
  { title: "Assigned MM / Exchanger & Deal Limits", body: ["Verify the identity and role of your assigned MM or Exchanger before sending funds. Do not send more than the confirmed deal limit without approval from the assigned MM or Exchanger.", "RainyDay is not responsible for losses caused by exceeding the confirmed limit."] },
  { title: "Cryptocurrency Transactions", body: ["You are responsible for verifying the wallet address, blockchain network, transaction amount, and other transaction details. Provide sufficient proof of payment, such as a TXID or transaction hash, when requested.", "Transfers sent to an incorrect address, network, unsupported token, or destination because of user error may not be recoverable or refundable. Network and transaction fees are not covered by the Exchanger for crypto deals, including C2C and C2I. The MM or Exchanger processes the amount actually received. Blockchain congestion, delays, network failures, and other issues outside RainyDay’s control are not their responsibility."] },
  { title: "Payment Details & Verification", body: ["Provide sufficient transaction proof when requested by server management. Verify all payment details and use only the latest details supplied by your assigned MM or Exchanger through the official transaction process.", "If payment details arrive through DMs or another unofficial channel, verify them in the official ticket before paying. RainyDay is not responsible for funds sent to incorrect or unauthorized details when the information was not properly verified."] },
  { title: "Third-Party Payments", body: ["Third-party and bank payments are strictly prohibited. The account, wallet, or payment method used must belong to the person authorized to make the transaction.", "Payments made through another person’s account or payment method may be rejected and may not be eligible for a refund. Make sure the payment comes from an allowed source."] },
  { title: "INR Transactions", body: ["Clients are responsible for applicable GST, taxes, payment-provider charges, and other additional charges. Paynote is mandatory for INR deals. Provide valid payment proof when requested and verify the amount and recipient before paying.", "RainyDay and the assigned MM or Exchanger are not responsible for bank restrictions, account freezes, payment holds, reversals, disputes, or provider limitations outside their reasonable control."] },
  { title: "Market Prices, Rates & Fees", body: ["The MM or Exchanger is not responsible for market price changes before, during, or after a transaction. Confirm the applicable rate before proceeding. Rates, fees, limits, and terms may change without prior notice.", "The rate or fee communicated by your assigned MM or Exchanger applies to the transaction. Cryptocurrency and other market-based assets may change in value while a transaction is pending; that fluctuation is the client’s responsibility."] },
  { title: "MM Availability", body: ["The Middleman is responsible for the agreed deal roles, such as Sender and Receiver. If an assigned MM goes offline after being notified or after a deal starts, the deal may remain pending until they return or another authorized staff member can continue it.", "Remain patient and responsive while a deal is pending. RainyDay is not responsible for delays caused by temporary staff unavailability when the transaction is handled appropriately once the MM returns or the deal is transferred."] },
  { title: "Client Activity & Responsiveness", body: ["Clients are responsible for inactivity or disruptive conduct during a deal. Stay active, respond throughout the process, and follow reasonable instructions from the assigned MM or Exchanger.", "Unreasonable inactivity may delay a transaction. Deliberately ignoring staff instructions may result in a pause or cancellation. Report suspicious activity, incorrect payment information, missing funds, or other deal issues promptly."] },
  { title: "Overpayments & Underpayments", body: ["Clients, Exchangers, and MMs are responsible for overpayments in exchanges. Send the exact amount agreed for the deal; any underpayment must be resolved before completion.", "Verify the required amount before sending funds. RainyDay is not responsible for losses caused by an incorrect amount sent through user error."] },
  { title: "Refunds", body: ["Refunds are provided only when a staff-related scam is verified to have occurred within the official RainyDay server. Deals conducted through DMs, outside the server, or through unofficial channels are unsupported and non-refundable.", "Refunds are generally not provided for client mistakes, incorrect wallet addresses or networks, unsupported crypto, incorrect payment details, third-party payments, transaction or network fees, blockchain delays or restrictions, off-server transactions, or failure to follow staff instructions. Staff may request documents and evidence when reviewing a refund."] },
  { title: "Chargebacks & Payment Reversals", body: ["RainyDay does not provide chargeback services. Use the server’s Safe Exchange guidance for safer transactions. Fraudulent, abusive, or unjustified chargebacks after a completed transaction are prohibited.", "If a client receives the agreed funds or service and then attempts an unjustified reversal, RainyDay may blacklist or restrict them, cancel pending transactions, or remove them. RainyDay is not responsible for reversals, holds, freezes, or disputes initiated by banks or payment providers. A client may remain responsible for a reversal after an exchange is completed."] },
  { title: "Suspicious, Flagged & Restricted Funds", body: ["Clients may be required to explain the source or legitimacy of funds. Failure to do so may result in loss of funds. RainyDay may pause, reject, or review transactions involving funds that appear suspicious, fraudulent, stolen, compromised, flagged, or otherwise problematic.", "If a crypto transaction causes a wallet or related service to become restricted, frozen, or investigated, the transaction may be held for review. RainyDay does not guarantee that crypto, fiat, wallets, bank accounts, or payment accounts will remain unrestricted."] },
  { title: "Middleman Responsibility", body: ["The MM’s responsibility is limited to carrying out the agreed procedure within the official RainyDay system. The MM is not responsible for events outside their reasonable control.", "If funds become frozen, locked, restricted, held, seized, or otherwise inaccessible because of bank or provider restrictions, reversals, blockchain or wallet restrictions, investigations, network problems, third-party actions, or legal requirements, an immediate refund or transfer cannot be guaranteed. Recovery depends on the funds becoming accessible through the relevant service. Transactions outside the official MM process are not covered. If RainyDay verifies that an MM genuinely lost account access during an active deal without intentional misconduct, they are not responsible for refunding inaccessible funds; any recovery depends on access being restored."] },
  { title: "Confirmation of Receipt", body: ["Verify that you have actually received the agreed funds or asset before confirming receipt. If anything is missing, incorrect, or suspicious, do not confirm; contact the assigned staff member immediately.", "Once receipt is confirmed, the transaction may be treated as complete. False confirmation or fraudulent claims of non-receipt may result in blacklisting."] },
  { title: "Disputes & Evidence", body: ["Report disputes through the official RainyDay support system and provide truthful, sufficient evidence. Evidence may include TXIDs, payment receipts, screenshots, ticket messages, payment references, timestamps, and other transaction records.", "Fake screenshots, edited receipts, fabricated TXIDs, false claims, or intentionally misleading evidence may result in disciplinary action. Staff decisions on internal disputes are final, subject to applicable law and platform rules."] },
  { title: "Logs & Records", body: ["RainyDay stores relevant chat logs, ticket information, transaction records, and other evidence as needed for security, verification, moderation, and dispute resolution. Authorized staff may review records when investigating scams, disputes, chargebacks, fraud, or other security issues.", "Closing a ticket, deleting a message, or leaving the server does not necessarily remove stored transaction records."] },
  { title: "Vouches & Reputation", body: ["A genuine vouch is expected after a successfully completed deal. Refusing to provide one may result in blacklisting or restriction from future services.", "Fake, manipulated, purchased, duplicated, or fraudulent vouches are prohibited. False accusations, fabricated transaction claims, or deliberate attempts to damage another user’s reputation may result in disciplinary action."] },
  { title: "Client Conduct", body: ["Treat staff and other members respectfully, follow reasonable instructions from the assigned MM or Exchanger, provide accurate transaction information, and remain responsive during active deals.", "Do not impersonate staff, abuse the MM or Exchange system, provide fake evidence, threaten or harass others, scam or deceive members, or bypass transaction limits, security procedures, or staff verification. Violations may result in warnings, cancellation, restrictions, blacklisting, or removal, depending on severity."] },
  { title: "Server Authority & Enforcement", body: ["The Server Owner and authorized RainyDay Executives have final authority over the interpretation, enforcement, and administration of these Terms. They may issue warnings, impose penalties, suspend or cancel transactions, restrict or blacklist users, remove access to services, or take other reasonable action to protect the server, staff, and users.", "When a situation is not covered, the Owner or an authorized Executive may introduce additional rules or temporary measures when reasonably needed to address new situations, security risks, abuse, or fraud. These measures may take immediate effect. No user may bypass an enforcement decision, and unauthorized staff or members may not make rules on RainyDay’s behalf."] },
];

export default function TermsPage() {
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(rules.length / 2);
  const currentRules = rules.slice(page * 2, page * 2 + 2);

  return (
    <main className="terms-page">
      <header className="terms-topbar">
        <a className="terms-brand" href="/landing_page" aria-label="Rainy MM home">
          <span className="terms-home-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1V10Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M9 21v-7h6v7" stroke="currentColor" strokeWidth="1.8"/></svg></span>
          <span>Rainy <b>MM</b></span>
        </a>
        <a className="terms-home-link" href="/landing_page">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1V10Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M9 21v-7h6v7" stroke="currentColor" strokeWidth="1.8"/></svg>
          <span>Home Page</span>
        </a>
      </header>
      <div className="terms-layout">
        <aside className="terms-sidebar">
          <p className="terms-kicker">RainyDay · Community & platform rules</p>
          <h1>Terms of Service</h1>
          <p className="terms-updated">Last updated November 29, 2026</p>
          <p className="terms-note">These rules are also available in the RainyDay Discord server.</p>
        </aside>
        <section className="terms-content" aria-live="polite">
          {currentRules.map((rule, index) => (
            <article className="terms-rule" key={rule.title}>
              <div className="terms-rule-heading"><span>{String(page * 2 + index + 1).padStart(2, "0")}</span><h2>{rule.title}</h2></div>
              <div className="terms-rule-body">{rule.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            </article>
          ))}
        </section>
      </div>
      <footer className="terms-footer">
        <span><b>{String(page + 1).padStart(2, "0")}</b> / {String(pageCount).padStart(2, "0")}</span>
        <nav className="terms-pagination" aria-label="Terms pages">
          <button type="button" onClick={() => setPage((value) => Math.max(0, value - 1))} disabled={page === 0}>← Previous</button>
          <button className="terms-next" type="button" onClick={() => setPage((value) => Math.min(pageCount - 1, value + 1))} disabled={page === pageCount - 1}>Next section →</button>
        </nav>
      </footer>
      <div className="terms-bottom"><span>© 2026 Rainy Exchange</span></div>
    </main>
  );
}
