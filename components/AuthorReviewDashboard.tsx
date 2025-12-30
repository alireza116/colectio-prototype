"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, XCircle, AlertCircle, HelpCircle } from "lucide-react";

interface ReviewSummary {
  reviewerId: string;
  reviewerName: string;
  recommendation: string;
  generalComments: string; // HTML content
}

interface AuthorReviewDashboardProps {
  reviews: ReviewSummary[];
}

export function AuthorReviewDashboard({ reviews }: AuthorReviewDashboardProps) {
  const getRecommendationBadge = (recommendation: string) => {
    switch (recommendation) {
      case "accept":
        return <Badge className="bg-green-600 hover:bg-green-700">Accept</Badge>;
      case "minor-revision":
        return <Badge className="bg-blue-600 hover:bg-blue-700">Minor Revision</Badge>;
      case "major-revision":
        return <Badge className="bg-orange-600 hover:bg-orange-700">Major Revision</Badge>;
      case "reject":
        return <Badge className="bg-red-600 hover:bg-red-700">Reject</Badge>;
      default:
        return <Badge variant="outline">Pending</Badge>;
    }
  };

  const getRecommendationIcon = (recommendation: string) => {
    switch (recommendation) {
      case "accept":
        return <CheckCircle2 className="h-5 w-5 text-green-600" />;
      case "minor-revision":
      case "major-revision":
        return <AlertCircle className="h-5 w-5 text-orange-600" />;
      case "reject":
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <HelpCircle className="h-5 w-5 text-gray-400" />;
    }
  };

  return (
    <div className="overflow-hidden h-full">
      <ScrollArea className="h-full pr-4">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Review Summary</CardTitle>
              <CardDescription>
                Overview of decisions from {reviews.length} reviewers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.reviewerId} className="flex items-center justify-between p-3 border rounded-lg bg-card">
                    <div className="flex items-center gap-3">
                      {getRecommendationIcon(review.recommendation)}
                      <span className="font-medium">{review.reviewerName}</span>
                    </div>
                    {getRecommendationBadge(review.recommendation)}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">General Comments</h3>
            {reviews.map((review, index) => (
              <Card key={review.reviewerId}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{review.reviewerName}</CardTitle>
                    {getRecommendationBadge(review.recommendation)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div 
                    className="prose prose-sm dark:prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: review.generalComments }}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
