"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function NewJournalPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    issn: "",
    field: "",
    description: "",
    peerReviewWorkflow: "",
    publicationFrequency: "",
    language: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Journal data:", formData);
    // In a real app, you would save this data to a database
    // For now, we'll generate a mock ID and navigate to the journal dashboard
    const journalId = `journal-${Date.now()}`;
    router.push(`/journal/${journalId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight mb-2">
            Create New Journal
          </h2>
          <p className="text-muted-foreground">
            Set up your academic journal with essential details and
            configuration.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-8">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>
                  Essential details about your journal
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Journal Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Journal of Computer Science Research"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="field">Field of Study *</Label>
                  <Select
                    value={formData.field}
                    onValueChange={(value) =>
                      setFormData({ ...formData, field: value })
                    }
                  >
                    <SelectTrigger id="field">
                      <SelectValue placeholder="Select a field" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="computer-science">
                        Computer Science
                      </SelectItem>
                      <SelectItem value="biology">Biology</SelectItem>
                      <SelectItem value="chemistry">Chemistry</SelectItem>
                      <SelectItem value="physics">Physics</SelectItem>
                      <SelectItem value="mathematics">Mathematics</SelectItem>
                      <SelectItem value="medicine">Medicine</SelectItem>
                      <SelectItem value="social-sciences">
                        Social Sciences
                      </SelectItem>
                      <SelectItem value="humanities">Humanities</SelectItem>
                      <SelectItem value="engineering">Engineering</SelectItem>
                      <SelectItem value="environmental-science">
                        Environmental Science
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Provide a brief description of the journal's scope and objectives..."
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Publishing Details */}
            <Card>
              <CardHeader>
                <CardTitle>Publishing Details</CardTitle>
                <CardDescription>
                  Configuration for journal operations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="peerReview">Peer Review Workflow *</Label>
                  <Select
                    value={formData.peerReviewWorkflow}
                    onValueChange={(value) =>
                      setFormData({ ...formData, peerReviewWorkflow: value })
                    }
                  >
                    <SelectTrigger id="peerReview">
                      <SelectValue placeholder="Select workflow type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single-blind">
                        Single-Blind Review
                      </SelectItem>
                      <SelectItem value="double-blind">
                        Double-Blind Review
                      </SelectItem>
                      <SelectItem value="open">Open Peer Review</SelectItem>
                      <SelectItem value="triple-blind">
                        Triple-Blind Review
                      </SelectItem>
                      <SelectItem value="post-publication">
                        Post-Publication Review
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">
                    Choose how manuscripts will be reviewed by peers
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="frequency">Publication Frequency</Label>
                  <Select
                    value={formData.publicationFrequency}
                    onValueChange={(value) =>
                      setFormData({ ...formData, publicationFrequency: value })
                    }
                  >
                    <SelectTrigger id="frequency">
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="continuous">
                        Continuous Publication
                      </SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="bi-monthly">Bi-Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="bi-annual">Bi-Annual</SelectItem>
                      <SelectItem value="annual">Annual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Additional Metadata */}
            <Card>
              <CardHeader>
                <CardTitle>Additional Metadata</CardTitle>
                <CardDescription>
                  Optional information for journal identification
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="issn">ISSN</Label>
                  <Input
                    id="issn"
                    placeholder="e.g., 1234-5678"
                    value={formData.issn}
                    onChange={(e) =>
                      setFormData({ ...formData, issn: e.target.value })
                    }
                  />
                  <p className="text-sm text-muted-foreground">
                    International Standard Serial Number (if applicable)
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="language">Primary Language</Label>
                  <Select
                    value={formData.language}
                    onValueChange={(value) =>
                      setFormData({ ...formData, language: value })
                    }
                  >
                    <SelectTrigger id="language">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="english">English</SelectItem>
                      <SelectItem value="spanish">Spanish</SelectItem>
                      <SelectItem value="french">French</SelectItem>
                      <SelectItem value="german">German</SelectItem>
                      <SelectItem value="chinese">Chinese</SelectItem>
                      <SelectItem value="japanese">Japanese</SelectItem>
                      <SelectItem value="multilingual">Multilingual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-4 justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/")}
              >
                Cancel
              </Button>
              <Button type="submit">Create Journal</Button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}
