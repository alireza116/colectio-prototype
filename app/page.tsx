import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl font-bold tracking-tight">colectio</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              A modern platform for academic publishing
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link href="/journal/new">
              <Button size="lg" className="text-base">
                Create New Journal
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-base">
              Browse Journals
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl">
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Transparent</h3>
              <p className="text-sm text-muted-foreground">
                Open peer review processes and clear publication workflows
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Modern</h3>
              <p className="text-sm text-muted-foreground">
                Built with the latest technology for seamless publishing
                experience
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Accessible</h3>
              <p className="text-sm text-muted-foreground">
                Making academic research accessible to everyone, everywhere
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
