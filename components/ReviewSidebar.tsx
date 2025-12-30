"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { RichTextEditor } from "@/components/rich-text-editor";
import { Comment } from "./PaperViewer";

interface ReviewSidebarProps {
  comments: Comment[];
  recommendation: string;
  setRecommendation: (value: string) => void;
  originality: string;
  setOriginality: (value: string) => void;
  methodology: string;
  setMethodology: (value: string) => void;
  significance: string;
  setSignificance: (value: string) => void;
  generalComments: string;
  setGeneralComments: (value: string) => void;
  onDeleteComment: (id: string) => void;
  onSubmitReview: () => void;
  onHoverComment: (id: string | null) => void;
  onClickComment?: (id: string) => void;
  readOnly?: boolean;
}

export function ReviewSidebar({
  comments,
  recommendation,
  setRecommendation,
  originality,
  setOriginality,
  methodology,
  setMethodology,
  significance,
  setSignificance,
  generalComments,
  setGeneralComments,
  onDeleteComment,
  onSubmitReview,
  onHoverComment,
  onClickComment,
  readOnly = false,
}: ReviewSidebarProps) {
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      methodology:
        "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      clarity:
        "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      accuracy: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
      general: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
      suggestion:
        "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    };
    return colors[category] || colors.general;
  };

  return (
    <div className="overflow-hidden h-full">
      <ScrollArea className="h-full pr-4">
        <div className="space-y-6">
          {/* Decision Questions */}
          <Card>
            <CardHeader>
              <CardTitle>Review Decision</CardTitle>
              <CardDescription>
                {readOnly ? "Reviewer's evaluation" : "Evaluate the manuscript based on key criteria"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="recommendation">Overall Recommendation</Label>
                <Select
                  value={recommendation}
                  onValueChange={setRecommendation}
                  disabled={readOnly}
                >
                  <SelectTrigger id="recommendation">
                    <SelectValue placeholder="Select recommendation" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="accept">Accept</SelectItem>
                    <SelectItem value="minor-revision">Minor Revision</SelectItem>
                    <SelectItem value="major-revision">Major Revision</SelectItem>
                    <SelectItem value="reject">Reject</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="originality">Originality</Label>
                <Select
                  value={originality}
                  onValueChange={setOriginality}
                  disabled={readOnly}
                >
                  <SelectTrigger id="originality">
                    <SelectValue placeholder="Rate originality" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">Excellent (5/5)</SelectItem>
                    <SelectItem value="4">Good (4/5)</SelectItem>
                    <SelectItem value="3">Satisfactory (3/5)</SelectItem>
                    <SelectItem value="2">Fair (2/5)</SelectItem>
                    <SelectItem value="1">Poor (1/5)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="methodology">Methodology Quality</Label>
                <Select
                  value={methodology}
                  onValueChange={setMethodology}
                  disabled={readOnly}
                >
                  <SelectTrigger id="methodology">
                    <SelectValue placeholder="Rate methodology" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">Excellent (5/5)</SelectItem>
                    <SelectItem value="4">Good (4/5)</SelectItem>
                    <SelectItem value="3">Satisfactory (3/5)</SelectItem>
                    <SelectItem value="2">Fair (2/5)</SelectItem>
                    <SelectItem value="1">Poor (1/5)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="significance">Significance and Impact</Label>
                <Select
                  value={significance}
                  onValueChange={setSignificance}
                  disabled={readOnly}
                >
                  <SelectTrigger id="significance">
                    <SelectValue placeholder="Rate significance" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">Excellent (5/5)</SelectItem>
                    <SelectItem value="4">Good (4/5)</SelectItem>
                    <SelectItem value="3">Satisfactory (3/5)</SelectItem>
                    <SelectItem value="2">Fair (2/5)</SelectItem>
                    <SelectItem value="1">Poor (1/5)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* General Comments */}
          <Card>
            <CardHeader>
              <CardTitle>General Comments</CardTitle>
              <CardDescription>
                {readOnly ? "Overall feedback" : "Provide overall feedback on the manuscript"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RichTextEditor
                content={generalComments}
                onChange={setGeneralComments}
                placeholder={readOnly ? "No comments provided." : "Enter your general comments about the paper..."}
                readOnly={readOnly}
              />
            </CardContent>
          </Card>

          {/* Inline Comments List */}
          <Card>
            <CardHeader>
              <CardTitle>Inline Comments ({comments.length})</CardTitle>
              <CardDescription>
                Hover over comments to see highlighted text in the paper
              </CardDescription>
            </CardHeader>
            <CardContent>
              {comments.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No inline comments yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="p-3 border rounded-lg hover:bg-accent transition-colors cursor-pointer"
                      onMouseEnter={() => onHoverComment(comment.id)}
                      onMouseLeave={() => onHoverComment(null)}
                      onClick={() => onClickComment?.(comment.id)}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <Badge className={getCategoryColor(comment.category)}>
                          {comment.category}
                        </Badge>
                        {!readOnly && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onDeleteComment(comment.id)}
                            className="h-6 px-2"
                          >
                            ×
                          </Button>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mb-2 italic">
                        &quot;{comment.selectedText.substring(0, 80)}
                        {comment.selectedText.length > 80 ? "..." : ""}
                        &quot;
                      </p>
                      <p className="text-sm">{comment.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Submit Button */}
          {!readOnly && (
            <div className="flex gap-3">
              <Button onClick={onSubmitReview} className="flex-1">
                Submit Review
              </Button>
              <Button variant="outline">Save Draft</Button>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
