"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// Mock journal data based on ID
const getJournalData = (id: string) => {
  const journals: Record<string, any> = {
    "1": {
      id: "1",
      name: "Journal of Computer Science Research",
      field: "Computer Science",
      description:
        "Leading publication in computer science research and innovation, focusing on AI, machine learning, and software engineering.",
      peerReviewWorkflow: "Double-Blind Review",
      publicationFrequency: "Quarterly",
      issn: "2234-5678",
      language: "English",
      createdDate: "2025-10-11",
    },
    "2": {
      id: "2",
      name: "Advances in Biological Sciences",
      field: "Biology",
      description:
        "Exploring the frontiers of biological research and discovery in molecular biology, genetics, and ecology.",
      peerReviewWorkflow: "Single-Blind Review",
      publicationFrequency: "Monthly",
      issn: "1234-5679",
      language: "English",
      createdDate: "2025-08-15",
    },
    "3": {
      id: "3",
      name: "Physics Today",
      field: "Physics",
      description:
        "Contemporary research in theoretical and applied physics, quantum mechanics, and astrophysics.",
      peerReviewWorkflow: "Open Peer Review",
      publicationFrequency: "Bi-monthly",
      issn: "3345-6789",
      language: "English",
      createdDate: "2025-06-20",
    },
  };
  
  return journals[id] || journals["1"];
};

// Mock data for papers by journal
const getSubmittedPapers = (journalId: string) => {
  const papers: Record<string, any[]> = {
    "1": [
      {
        id: 1,
        title: "Machine Learning Approaches to Natural Language Processing",
        authors: ["Dr. Sarah Johnson", "Dr. Michael Chen"],
        submittedDate: "2025-10-01",
        status: "under-review",
      },
      {
        id: 2,
        title: "Quantum Computing: Recent Advances and Future Directions",
        authors: ["Prof. David Williams"],
        submittedDate: "2025-09-28",
        status: "awaiting-reviewers",
      },
      {
        id: 3,
        title: "Blockchain Technology in Healthcare Systems",
        authors: ["Dr. Emily Rodriguez", "Dr. James Park", "Dr. Lisa Anderson"],
        submittedDate: "2025-09-15",
        status: "revision-requested",
      },
    ],
    "2": [
      {
        id: 10,
        title: "CRISPR Gene Editing: Applications in Modern Medicine",
        authors: ["Dr. Jennifer Wu", "Prof. Richard Davis"],
        submittedDate: "2025-11-05",
        status: "under-review",
      },
      {
        id: 11,
        title: "Microbiome Analysis in Human Health and Disease",
        authors: ["Dr. Patricia Martinez"],
        submittedDate: "2025-10-28",
        status: "awaiting-reviewers",
      },
    ],
    "3": [
      {
        id: 20,
        title: "Dark Matter Detection Methods in Modern Astrophysics",
        authors: ["Prof. Alan Thompson", "Dr. Maria Garcia"],
        submittedDate: "2025-11-10",
        status: "under-review",
      },
      {
        id: 21,
        title: "Quantum Entanglement in Multi-Particle Systems",
        authors: ["Dr. James Wilson"],
        submittedDate: "2025-10-15",
        status: "revision-requested",
      },
    ],
  };
  return papers[journalId] || papers["1"];
};

const getPublishedPapers = (journalId: string) => {
  const papers: Record<string, any[]> = {
    "1": [
      {
        id: 4,
        title: "Deep Neural Networks for Image Recognition",
        authors: ["Dr. Robert Smith", "Dr. Anna Lee"],
        publishedDate: "2025-08-15",
        citations: 12,
      },
      {
        id: 5,
        title: "Cloud Computing Architectures: A Comprehensive Survey",
        authors: ["Prof. Michael Brown"],
        publishedDate: "2025-07-22",
        citations: 24,
      },
    ],
    "2": [
      {
        id: 12,
        title: "Genetic Markers in Cancer Research",
        authors: ["Dr. Susan Lee", "Dr. Michael Chen"],
        publishedDate: "2025-09-10",
        citations: 18,
      },
    ],
    "3": [
      {
        id: 22,
        title: "Gravitational Waves: A New Window to the Universe",
        authors: ["Prof. David Anderson"],
        publishedDate: "2025-08-20",
        citations: 31,
      },
    ],
  };
  return papers[journalId] || papers["1"];
};

const reviewers = [
  {
    id: 1,
    name: "Dr. Alice Thompson",
    affiliation: "MIT",
    expertise: "Machine Learning, AI",
    assignedPapers: 2,
  },
  {
    id: 2,
    name: "Prof. John Martinez",
    affiliation: "Stanford University",
    expertise: "Quantum Computing, Algorithms",
    assignedPapers: 1,
  },
  {
    id: 3,
    name: "Dr. Sophia Chen",
    affiliation: "Carnegie Mellon University",
    expertise: "Distributed Systems, Cloud Computing",
    assignedPapers: 0,
  },
];

export default function JournalDashboardPage() {
  const params = useParams();
  const journalId = params.id as string;
  const journal = getJournalData(journalId);
  const submittedPapers = getSubmittedPapers(journalId);
  const publishedPapers = getPublishedPapers(journalId);

  const getStatusBadge = (status: string) => {
    const variants: Record<
      string,
      {
        variant: "default" | "secondary" | "destructive" | "outline";
        label: string;
      }
    > = {
      "under-review": { variant: "default", label: "Under Review" },
      "awaiting-reviewers": {
        variant: "secondary",
        label: "Awaiting Reviewers",
      },
      "revision-requested": { variant: "outline", label: "Revision Requested" },
    };
    const config = variants[status] || {
      variant: "outline" as const,
      label: status,
    };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Journal Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-4xl font-bold tracking-tight mb-2">
                {journal.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
                <span className="font-medium">{journal.field}</span>
                <span>•</span>
                <span>ISSN: {journal.issn}</span>
                <span>•</span>
                <span>{journal.peerReviewWorkflow}</span>
                <span>•</span>
                <span>{journal.publicationFrequency}</span>
              </div>
              <p className="text-muted-foreground max-w-3xl">
                {journal.description}
              </p>
            </div>
            <Button>Edit Journal</Button>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Statistics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Submitted Papers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{submittedPapers.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Published Papers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{publishedPapers.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Reviewers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{reviewers.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Citations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {publishedPapers.reduce((sum, p) => sum + p.citations, 0)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="submissions" className="space-y-6">
          <TabsList>
            <TabsTrigger value="submissions">Submissions</TabsTrigger>
            <TabsTrigger value="published">Published</TabsTrigger>
            <TabsTrigger value="reviewers">Reviewers</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Submissions Tab */}
          <TabsContent value="submissions" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">Submitted Papers</h2>
                <p className="text-sm text-muted-foreground">
                  Manage incoming manuscript submissions
                </p>
              </div>
              <Button>New Submission</Button>
            </div>

            <div className="space-y-4">
              {submittedPapers.map((paper) => (
                <Card key={paper.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">
                          {paper.title}
                        </CardTitle>
                        <CardDescription>
                          {paper.authors.join(", ")}
                        </CardDescription>
                      </div>
                      {getStatusBadge(paper.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Submitted: {paper.submittedDate}
                      </span>
                      <div className="flex gap-2">
                        <Link href={`/review/${paper.id}`}>
                          <Button variant="outline" size="sm">
                            Review Paper
                          </Button>
                        </Link>
                        <Button size="sm">Assign Reviewers</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Published Tab */}
          <TabsContent value="published" className="space-y-4">
            <div className="mb-4">
              <h2 className="text-2xl font-bold">Published Papers</h2>
              <p className="text-sm text-muted-foreground">
                View all published articles in this journal
              </p>
            </div>

            <div className="space-y-4">
              {publishedPapers.map((paper) => (
                <Card key={paper.id}>
                  <CardHeader>
                    <CardTitle className="text-lg mb-2">
                      {paper.title}
                    </CardTitle>
                    <CardDescription>
                      {paper.authors.join(", ")}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span>Published: {paper.publishedDate}</span>
                        <span>•</span>
                        <span>{paper.citations} citations</span>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          View Article
                        </Button>
                        <Button variant="outline" size="sm">
                          Metrics
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reviewers Tab */}
          <TabsContent value="reviewers" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">Reviewers</h2>
                <p className="text-sm text-muted-foreground">
                  Manage your journal&apos;s peer review panel
                </p>
              </div>
              <Button>Invite Reviewer</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviewers.map((reviewer) => (
                <Card key={reviewer.id}>
                  <CardHeader>
                    <CardTitle className="text-lg">{reviewer.name}</CardTitle>
                    <CardDescription>{reviewer.affiliation}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm font-medium mb-1">Expertise</p>
                      <p className="text-sm text-muted-foreground">
                        {reviewer.expertise}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm text-muted-foreground">
                        Assigned Papers: {reviewer.assignedPapers}
                      </span>
                      <Button variant="outline" size="sm">
                        Assign Paper
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-4">
            <div className="mb-4">
              <h2 className="text-2xl font-bold">Journal Settings</h2>
              <p className="text-sm text-muted-foreground">
                Configure journal metadata and policies
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium mb-1">Field of Study</p>
                    <p className="text-muted-foreground">{journal.field}</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Primary Language</p>
                    <p className="text-muted-foreground">{journal.language}</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Peer Review Workflow</p>
                    <p className="text-muted-foreground">
                      {journal.peerReviewWorkflow}
                    </p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Publication Frequency</p>
                    <p className="text-muted-foreground">
                      {journal.publicationFrequency}
                    </p>
                  </div>
                </div>
                <div className="pt-4">
                  <Button>Update Settings</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Editorial Board</CardTitle>
                <CardDescription>
                  Manage editors and editorial staff
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline">Manage Board Members</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Submission Guidelines</CardTitle>
                <CardDescription>
                  Define guidelines for manuscript submissions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline">Edit Guidelines</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
