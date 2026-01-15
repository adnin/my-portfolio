export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-100">
      <div className="mx-auto max-w-4xl px-4 py-8 text-sm text-zinc-500">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Adnin</span>
          <span className="text-zinc-400">Built with Next.js • Tailwind • MDX</span>
        </div>
      </div>
    </footer>
  );
}
