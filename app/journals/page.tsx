import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function JournalsPage() {
  // Placeholder data for demonstration
  const journals = [
    {
      id: 1,
      name: "Journal of Computer Science Research",
      field: "Computer Science",
      description:
        "Leading publication in computer science research and innovation, focusing on AI, machine learning, and software engineering",
    },
    {
      id: 2,
      name: "Advances in Biological Sciences",
      field: "Biology",
      description:
        "Exploring the frontiers of biological research and discovery in molecular biology, genetics, and ecology",
    },
    {
      id: 3,
      name: "Physics Today",
      field: "Physics",
      description: "Contemporary research in theoretical and applied physics, quantum mechanics, and astrophysics",
    },
    {
      id: 4,
      name: "International Journal of Data Science",
      field: "Data Science",
      description:
        "Cutting-edge research in data analytics, big data, and statistical modeling for modern applications",
    },
    {
      id: 5,
      name: "Medical Research Quarterly",
      field: "Medicine",
      description:
        "Peer-reviewed medical research covering clinical trials, patient care, and healthcare innovation",
    },
    {
      id: 6,
      name: "Journal of Environmental Studies",
      field: "Environmental Science",
      description:
        "Addressing global environmental challenges through research in climate science, sustainability, and conservation",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight mb-2">
            Browse Journals
          </h2>
          <p className="text-muted-foreground">
            Explore our collection of academic journals across various fields
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {journals.map((journal) => (
            <Card
              key={journal.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <CardTitle className="text-lg">{journal.name}</CardTitle>
                <CardDescription>{journal.field}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {journal.description}
                </p>
                <Link href={`/journal/${journal.id}`}>
                  <Button variant="outline" size="sm" className="w-full">
                    View Journal
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Don&apos;t see your journal listed?
          </p>
          <Link href="/journal/new">
            <Button>Create New Journal</Button>
          </Link>
        </div>
      </main>
    </div>
  );
}


