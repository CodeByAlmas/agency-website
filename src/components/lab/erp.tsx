"use client";
import { useState } from "react";
import { input, panel, primary } from "./ui";

const initial = [{ name: "Office chair", price: 3500, stock: 14 }, { name: "Study desk", price: 6200, stock: 8 }, { name: "LED lamp", price: 900, stock: 25 }];
const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
type Invoice = { no: number; item: string; qty: number; base: number };

export default function Erp() {
  const [items, setItems] = useState(initial);
  const [pick, setPick] = useState(0);
  const [qty, setQty] = useState(2);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const last = invoices[0];
  const valid = Number.isInteger(qty) && qty > 0 && qty <= items[pick].stock;
  const revenue = invoices.reduce((a, i) => a + i.base * 1.18, 0);

  const sell = () => {
    if (!valid) return;
    setItems(items.map((x, i) => (i === pick ? { ...x, stock: x.stock - qty } : x)));
    setInvoices([{ no: 101 + invoices.length, item: items[pick].name, qty, base: items[pick].price * qty }, ...invoices]);
  };

  return (
    <div>
      <p className="text-sm text-white/60">Make a sale and watch stock, invoice and accounts update together. Sample data with 18% tax as an example.</p>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className={`${panel} p-4`}>
          <p className="display text-lg">New order</p>
          <select value={pick} onChange={(e) => setPick(Number(e.target.value))} aria-label="Product" className={`${input} mt-3`}>
            {items.map((x, i) => <option key={x.name} value={i}>{x.name}, {rupees(x.price)}</option>)}
          </select>
          <input type="number" min={1} value={qty || ""} onChange={(e) => setQty(Number(e.target.value))} aria-label="Quantity" className={`${input} mt-2`} />
          <button onClick={sell} disabled={!valid} className={`${primary} mt-3 w-full`}>Create invoice</button>
          {!valid && <p role="status" className="mt-2 text-xs text-signal">Enter a quantity from 1 to {items[pick].stock}.</p>}
          <button onClick={() => { setItems(initial); setInvoices([]); }} className="mt-3 text-xs text-white/50 underline">Reset demo</button>
        </div>
        <div className={`${panel} p-4`}>
          <p className="display text-lg">Inventory</p>
          {items.map((x) => (
            <div key={x.name} className="mt-4">
              <p className="flex justify-between text-sm">{x.name}<span className={x.stock <= 5 ? "text-signal" : ""}>{x.stock} left{x.stock <= 5 ? ", reorder" : ""}</span></p>
              <div className="mt-1.5 h-2 rounded bg-white/10"><div className={`h-full rounded transition-all duration-700 ${x.stock <= 5 ? "bg-signal" : "bg-white"}`} style={{ width: `${(x.stock / 25) * 100}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl bg-paper p-4 font-mono text-xs text-ink">
          <p className="display text-lg">Invoice {last ? `#${last.no}` : ""}</p>
          {last ? (
            <div key={last.no} className="mt-3 animate-[rise_.4s_both] space-y-2">
              <p>{last.item} × {last.qty}</p>
              <p className="flex justify-between border-t border-ink/20 pt-2">Subtotal<span>{rupees(last.base)}</span></p>
              <p className="flex justify-between">Tax 18%<span>{rupees(last.base * 0.18)}</span></p>
              <p className="flex justify-between border-t border-ink pt-2 text-sm font-bold">Total<span>{rupees(last.base * 1.18)}</span></p>
            </div>
          ) : <p className="mt-3 text-slate">No invoice yet.</p>}
        </div>
      </div>
      <div className={`${panel} mt-4 flex flex-wrap justify-between gap-3 p-4`}>
        <p>Orders today <b className="display ml-2 text-2xl">{invoices.length}</b></p>
        <p>Sales with tax <b className="display ml-2 text-2xl text-signal">{rupees(revenue)}</b></p>
      </div>
    </div>
  );
}
