import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="border-b bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold tracking-tight">colectio</h1>
            <span className="text-sm text-muted-foreground hidden sm:inline"></span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Home
            </Link>
            <Link
              href="/journal/new"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Create Journal
            </Link>
            <Link
              href="/journals"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Browse Journals
            </Link>
            <Link
              href="/author/papers"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Author Dashboard
            </Link>
            <Button size="sm" variant="outline">
              Sign In
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
}
