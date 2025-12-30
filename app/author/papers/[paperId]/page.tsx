"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, FileClock, ExternalLink } from "lucide-react";

// Mock Data
const MOCK_VERSIONS = [
  {
    id: "v3",
    version: "3.0",
    created: "2024-03-15",
    status: "submitted",
    journal: "Journal of Artificial Intelligence Research",
    submissionId: "123", // Links to /author/reviews/123
  },
  {
    id: "v2",
    version: "2.0",
    created: "2024-02-20",
    status: "rejected",
    journal: "Nature Machine Intelligence",
    submissionId: "122",
  },
  {
    id: "v1",
    version: "1.0",
    created: "2024-01-10",
    status: "draft",
    journal: null,
    submissionId: null,
  },
];

export default function PaperVersionsPage() {
  const params = useParams();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "submitted":
        return <Badge className="bg-blue-600">Submitted</Badge>;
      case "accepted":
        return <Badge className="bg-green-600">Accepted</Badge>;
      case "rejected":
        return <Badge className="bg-red-600">Rejected</Badge>;
      case "draft":
        return <Badge variant="secondary">Draft</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="container mx-auto py-10 px-6 max-w-7xl">
      <div className="mb-8">
        <Link
          href="/author/papers"
          className="flex items-center text-muted-foreground hover:text-primary mb-4 transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Papers
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">
          Paper Versions: #{params.paperId}
        </h1>
        <p className="text-muted-foreground mt-2">
          History of versions and submissions for this paper
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Version History</CardTitle>
          <CardDescription>
            View details and status of each version
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Version</TableHead>
                <TableHead>Created Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Submitted To</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_VERSIONS.map((version) => (
                <TableRow key={version.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <FileClock className="h-4 w-4 text-muted-foreground" />
                      v{version.version}
                    </div>
                  </TableCell>
                  <TableCell>{version.created}</TableCell>
                  <TableCell>{getStatusBadge(version.status)}</TableCell>
                  <TableCell>
                    {version.journal ? (
                      <span className="italic">{version.journal}</span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {version.submissionId ? (
                      <Link href={`/author/reviews/${version.submissionId}?paperId=${params.paperId}`}>
                        <Button size="sm" variant="outline">
                          View Reviews <ExternalLink className="ml-2 h-3 w-3" />
                        </Button>
                      </Link>
                    ) : (
                      <Button size="sm" variant="ghost" disabled>
                        No Reviews
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
