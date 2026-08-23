export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      {children}
    </main>
  );
}
