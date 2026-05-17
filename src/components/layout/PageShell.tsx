export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-[1200px] px-4 md:px-6 py-10 md:py-16 space-y-16 md:space-y-24"
    >
      {children}
    </main>
  );
}
