export default function Loading() {
  return (
    <main className="wrap" aria-busy="true" aria-label="Memuat">
      <div className="sk" style={{ height: 40, width: 180, marginBottom: 24 }} />
      <div className="grid">
        <div className="sk" style={{ height: 460 }} />
        <div className="sk" style={{ height: 460 }} />
      </div>
    </main>
  );
}
