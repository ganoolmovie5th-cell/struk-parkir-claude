"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Dict } from "@/lib/i18n";
import { calcFee, durationText, fmtDate, parseLocal, rupiah } from "@/lib/parking";

const init = {
  location: "ITC KUNINGAN",
  ticket: "PP205-FLEG5",
  inDate: "2026-11-18",
  inTime: "12:57:08",
  inGate: "M03",
  outDate: "2026-11-18",
  outTime: "13:58:46",
  outGate: "F05",
  balance: "12279",
  cardNo: "0145200308419904",
  tid: "ESP03214",
};

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/;
const fmtTime = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 6);
  return d.slice(0, 2) + (d.length > 2 ? ":" + d.slice(2, 4) : "") + (d.length > 4 ? ":" + d.slice(4, 6) : "");
};

const pad = (n: number, w: number) => rupiah(n).padStart(w);


type Calc = { sec: number; ok: boolean; a?: Date; b?: Date };

function Receipt({ f, calc, fee, bal, zoom }: { f: typeof init; calc: Calc; fee: number; bal: number; zoom?: number }) {
  return (
    <div className="paper" style={zoom ? { zoom } : undefined}>
      <div className="c">{f.location.toUpperCase()}</div>
      <pre>
        <span className="big">MOBIL</span>{"\n"}
        {f.ticket}{"\n"}
        {`In      : ${calc.a ? fmtDate(calc.a) : "-"} - ${f.inGate}`}{"\n"}
        {`        : ${calc.b ? fmtDate(calc.b) : "-"} - ${f.outGate}`}{"\n"}
        {`Duration: ${calc.ok ? durationText(calc.sec) : "-"}`}
      </pre>
      <div className="gap" />
      <pre>
        <b>{`Biaya Parkir: Rp${pad(calc.ok ? fee : 0, 10)}`}</b>
      </pre>
      <div className="gap" />
      <pre>
        {`Tapcash Balance: Rp${pad(bal, 10)}`}{"\n"}
        {`Tapcash CardNo : ${f.cardNo}`}{"\n"}
        {`Tapcash TID    : ${f.tid}`}
      </pre>
      <div className="foot">
        TERIMA KASIH<br />Biaya Parkir<br />sudah termasuk PBJT Parkir
      </div>
    </div>
  );
}

const ZMIN = 0.6, ZMAX = 3;

export default function Generator({ t }: { t: Dict["app"] }) {
  const [f, setF] = useState(init);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(1.6);
  const dlg = useRef<HTMLDialogElement>(null);

  const set = (k: keyof typeof init) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setF((s) => ({ ...s, [k]: e.target.value }));
  const setTime = (k: "inTime" | "outTime") => (e: React.ChangeEvent<HTMLInputElement>) =>
    setF((s) => ({ ...s, [k]: fmtTime(e.target.value) }));
  const setBalance = (e: React.ChangeEvent<HTMLInputElement>) =>
    setF((s) => ({ ...s, balance: e.target.value.replace(/\D/g, "").slice(0, 9) }));

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const valid = Boolean(f.inDate && f.outDate && TIME_RE.test(f.inTime) && TIME_RE.test(f.outTime));
  const calc: Calc = useMemo(() => {
    if (!valid) return { sec: 0, ok: false };
    const a = parseLocal(`${f.inDate}T${f.inTime}`), b = parseLocal(`${f.outDate}T${f.outTime}`);
    if (!a || !b) return { sec: 0, ok: false };
    const sec = Math.round((b.getTime() - a.getTime()) / 1000);
    return { sec, ok: sec > 0, a, b };
  }, [valid, f.inDate, f.inTime, f.outDate, f.outTime]);

  const fee = calcFee(calc.sec);
  const bal = Number(f.balance) || 0;
  const zoomBy = (d: number) => setZoom((z) => Math.min(ZMAX, Math.max(ZMIN, Math.round((z + d) * 10) / 10)));

  return (
    <>
      <section className="card no-print" aria-labelledby="t">
        <h2 id="t" style={{ marginBottom: 16 }}>{t.heading}</h2>
        <div className="fields">
          <label className="full">{t.location}
            <input value={f.location} onChange={set("location")} />
          </label>
          <label>{t.ticket}
            <input value={f.ticket} onChange={set("ticket")} />
          </label>
          <label>{t.inGate}
            <input value={f.inGate} onChange={set("inGate")} />
          </label>
          <label>{t.inDate}
            <input type="date" value={f.inDate} onChange={set("inDate")} />
          </label>
          <label>{t.inTime}
            <input inputMode="numeric" placeholder="HH:MM:SS" maxLength={8} autoComplete="off" value={f.inTime} onChange={setTime("inTime")} />
          </label>
          <label>{t.outDate}
            <input type="date" value={f.outDate} onChange={set("outDate")} />
          </label>
          <label>{t.outTime}
            <input inputMode="numeric" placeholder="HH:MM:SS" maxLength={8} autoComplete="off" value={f.outTime} onChange={setTime("outTime")} />
          </label>
          <label>{t.outGate}
            <input value={f.outGate} onChange={set("outGate")} />
          </label>
          <label>{t.duration}
            <input readOnly value={calc.ok ? durationText(calc.sec) : "-"} />
          </label>
          <label>{t.fee}
            <input readOnly value={calc.ok ? `Rp ${rupiah(fee)}` : "-"} />
          </label>
          <label>{t.balance}
            <input inputMode="numeric" value={f.balance ? rupiah(bal) : ""} onChange={setBalance} />
          </label>
          <label>{t.cardNo}
            <input inputMode="numeric" value={f.cardNo} onChange={set("cardNo")} />
          </label>
          <label>{t.tid}
            <input value={f.tid} onChange={set("tid")} />
          </label>
        </div>
        <p className="err" role="alert" style={{ marginTop: 12 }}>
          {!valid ? t.invalidTime : !calc.ok ? t.outBeforeIn : ""}
        </p>
        <div className="actions">
          <button className="btn" onClick={() => setOpen(true)} disabled={!calc.ok}>{t.preview}</button>
        </div>
        <p className="hint">{t.hint}</p>
      </section>

      <dialog
        ref={dlg}
        className="modal no-print"
        aria-label={t.modal}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dlg.current) setOpen(false); }}
      >
        <div className="modal-bar">
          <div className="zoom" role="group" aria-label={t.zoom}>
            <button className="btn ghost" onClick={() => zoomBy(-0.2)} disabled={zoom <= ZMIN} aria-label={t.zoomOut}>&minus;</button>
            <span aria-live="polite">{Math.round(zoom * 100)}%</span>
            <button className="btn ghost" onClick={() => zoomBy(0.2)} disabled={zoom >= ZMAX} aria-label={t.zoomIn}>+</button>
          </div>
          <div className="zoom">
            <button className="btn" onClick={() => window.print()}>{t.print}</button>
            <button className="btn ghost" onClick={() => setOpen(false)} aria-label={t.close} title={t.close}>&times;</button>
          </div>
        </div>
        <div className="modal-body">
          <Receipt f={f} calc={calc} fee={fee} bal={bal} zoom={zoom} />
        </div>
      </dialog>

      <div className="print-only">
        <Receipt f={f} calc={calc} fee={fee} bal={bal} />
      </div>
    </>
  );
}
