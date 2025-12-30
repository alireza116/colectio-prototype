"use client";

import Link from "next/link";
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
import { FileText, Plus, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Mock Data
const MOCK_PAPERS = [
  {
    id: "1",
    title: "Machine Learning Approaches to Natural Language Processing: A Comprehensive Survey",
    lastModified: "2024-03-15",
    status: "submitted",
    versions: 3,
  },
  {
    id: "2",
    title: "Optimizing Database Queries with AI-Driven Indexing",
    lastModified: "2024-02-28",
    status: "draft",
    versions: 1,
  },
  {
    id: "3",
    title: "The Impact of Quantum Computing on Cryptography",
    lastModified: "2024-01-10",
    status: "published",
    versions: 5,
  },
];

export default function AuthorPapersPage() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "submitted":
        return <Badge className="bg-blue-600">Submitted</Badge>;
      case "published":
        return <Badge className="bg-green-600">Published</Badge>;
      case "draft":
        return <Badge variant="secondary">Draft</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="container mx-auto py-10 px-6 max-w-7xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Papers</h1>
          <p className="text-muted-foreground mt-2">
            Manage your research papers and submissions
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> New Paper
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Papers</CardTitle>
          <CardDescription>
            A list of all your papers and their current status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[400px]">Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Modified</TableHead>
                <TableHead>Versions</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_PAPERS.map((paper) => (
                <TableRow key={paper.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-md">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <Link
                        href={`/author/papers/${paper.id}`}
                        className="hover:underline"
                      >
                        {paper.title}
                      </Link>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(paper.status)}</TableCell>
                  <TableCell>{paper.lastModified}</TableCell>
                  <TableCell>{paper.versions}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/author/papers/${paper.id}`}>
                            View Versions
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>Edit Draft</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
