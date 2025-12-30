"use client";

import { useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { PaperViewer, Comment } from "@/components/PaperViewer";
import { ReviewSidebar } from "@/components/ReviewSidebar";
import { AuthorReviewDashboard } from "@/components/AuthorReviewDashboard";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

// Mock Data
const MOCK_REVIEWERS = [
  { id: "r1", name: "Reviewer 1" },
  { id: "r2", name: "Reviewer 2" },
  { id: "r3", name: "Reviewer 3" },
];

const MOCK_REVIEWS = {
  r1: {
    recommendation: "minor-revision",
    originality: "4",
    methodology: "4",
    significance: "5",
    generalComments: "<p>This is a strong paper with significant contributions. The methodology is sound, but there are a few minor clarifications needed in the results section.</p>",
    comments: [
      {
        id: "c1",
        text: "Please clarify the sample size calculation here. More details about the dataset size would strengthen this claim.",
        category: "methodology",
        selectedText: "systematic review of over 200 peer-reviewed publications",
        startOffset: 0,
        endOffset: 57,
        elementId: "methods-p1",
        startContainerPath: [0],
        endContainerPath: [0],
        startTextOffset: 34,
        endTextOffset: 91,
        reviewerId: "r1",
      },
      {
        id: "c1b",
        text: "This is a strong conclusion. Consider adding specific examples of the challenges mentioned.",
        category: "suggestion",
        selectedText: "important challenges remain, including computational costs, environmental impact, bias in training data",
        startOffset: 0,
        endOffset: 103,
        elementId: "conclusion-body",
        startContainerPath: [0],
        endContainerPath: [0],
        startTextOffset: 247,
        endTextOffset: 350,
        reviewerId: "r1",
      },
      {
        id: "c1c",
        text: "Please add a citation for this claim.",
        category: "accuracy",
        selectedText: "transformer architecture introduced by Vaswani et al. (2017)",
        startOffset: 0,
        endOffset: 61,
        elementId: "intro-p2",
        startContainerPath: [0],
        endContainerPath: [0],
        startTextOffset: 72,
        endTextOffset: 133,
        reviewerId: "r1",
      },
    ] as Comment[],
  },
  r2: {
    recommendation: "accept",
    originality: "5",
    methodology: "5",
    significance: "5",
    generalComments: "<p>Excellent work. The survey is comprehensive and well-structured. I have no major concerns.</p>",
    comments: [
      {
        id: "c2a",
        text: "This is an excellent opening statement. Very clear and engaging.",
        category: "clarity",
        selectedText: "Natural Language Processing (NLP) has experienced remarkable progress in recent years",
        startOffset: 0,
        endOffset: 86,
        elementId: "abstract-body",
        startContainerPath: [0],
        endContainerPath: [0],
        startTextOffset: 0,
        endTextOffset: 86,
        reviewerId: "r2",
      },
      {
        id: "c2b",
        text: "Well articulated summary of the field's evolution.",
        category: "general",
        selectedText: "evolution from traditional statistical methods to modern transformer-based architectures",
        startOffset: 0,
        endOffset: 89,
        elementId: "abstract-body",
        startContainerPath: [0],
        endContainerPath: [0],
        startTextOffset: 270,
        endTextOffset: 359,
        reviewerId: "r2",
      },
    ] as Comment[],
  },
  r3: {
    recommendation: "major-revision",
    originality: "3",
    methodology: "3",
    significance: "4",
    generalComments: "<p>The topic is interesting, but the coverage of early statistical methods is lacking. The paper focuses too heavily on recent deep learning approaches.</p>",
    comments: [
      {
        id: "c3a",
        text: "You should also mention HMMs in more detail and discuss their impact on early NLP systems.",
        category: "suggestion",
        selectedText: "The 1990s saw a shift towards statistical methods",
        startOffset: 0,
        endOffset: 50,
        elementId: "background-p1",
        startContainerPath: [0],
        endContainerPath: [0],
        startTextOffset: 140,
        endTextOffset: 190,
        reviewerId: "r3",
      },
      {
        id: "c3b",
        text: "This section needs more depth. Consider expanding on rule-based systems and their limitations.",
        category: "methodology",
        selectedText: "early rule-based systems that attempted to translate between languages using predefined grammatical rules",
        startOffset: 0,
        endOffset: 105,
        elementId: "background-p1",
        startContainerPath: [0],
        endContainerPath: [0],
        startTextOffset: 64,
        endTextOffset: 169,
        reviewerId: "r3",
      },
      {
        id: "c3c",
        text: "This claim is too broad. Not all traditional approaches have been superseded.",
        category: "accuracy",
        selectedText: "have been largely superseded by data-driven machine learning methods",
        startOffset: 0,
        endOffset: 69,
        elementId: "intro-p1",
        startContainerPath: [0],
        endContainerPath: [0],
        startTextOffset: 195,
        endTextOffset: 264,
        reviewerId: "r3",
      },
      {
        id: "c3d",
        text: "Good point about self-attention. Consider also discussing the computational complexity tradeoffs.",
        category: "suggestion",
        selectedText: "The self-attention mechanism allows models to capture long-range dependencies more effectively",
        startOffset: 0,
        endOffset: 94,
        elementId: "results-p1",
        startContainerPath: [0],
        endContainerPath: [0],
        startTextOffset: 245,
        endTextOffset: 339,
        reviewerId: "r3",
      },
      {
        id: "c3e",
        text: "This is unclear. What specific benchmarks are you referring to?",
        category: "clarity",
        selectedText: "approach and sometimes exceed human-level performance on specific benchmarks",
        startOffset: 0,
        endOffset: 77,
        elementId: "intro-p2",
        startContainerPath: [0],
        endContainerPath: [0],
        startTextOffset: 254,
        endTextOffset: 331,
        reviewerId: "r3",
      },
    ] as Comment[],
  },
};

export default function AuthorReviewsPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const paperId = searchParams.get("paperId");
  const [selectedReviewer, setSelectedReviewer] = useState<string>("all");
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);

  // Aggregate data for "All" view
  const allComments = Object.values(MOCK_REVIEWS).flatMap((r) => r.comments);
  const reviewSummaries = MOCK_REVIEWERS.map((reviewer) => ({
    reviewerId: reviewer.id,
    reviewerName: reviewer.name,
    recommendation: MOCK_REVIEWS[reviewer.id as keyof typeof MOCK_REVIEWS].recommendation,
    generalComments: MOCK_REVIEWS[reviewer.id as keyof typeof MOCK_REVIEWS].generalComments,
  }));

  const currentReview = selectedReviewer !== "all" ? MOCK_REVIEWS[selectedReviewer as keyof typeof MOCK_REVIEWS] : null;

  return (
    <div className="fixed inset-0 top-[73px] overflow-hidden flex flex-col bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <div className="flex-1 flex flex-col overflow-hidden max-w-[1800px] mx-auto w-full px-6 py-6">
        <div className="mb-4 flex-shrink-0 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Link href={paperId ? `/author/papers/${paperId}` : "/author/papers"}>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <h1 className="text-3xl font-bold tracking-tight">
                Reviews: Paper #{params.id}
              </h1>
            </div>
            <p className="text-muted-foreground ml-10">
              View feedback from reviewers
            </p>
          </div>
          
          <Tabs value={selectedReviewer} onValueChange={setSelectedReviewer} className="w-[400px]">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All</TabsTrigger>
              {MOCK_REVIEWERS.map((r) => (
                <TabsTrigger key={r.id} value={r.id}>{r.name}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-hidden min-h-0">
          {/* Left Side - Paper */}
          <div className="lg:col-span-2 overflow-hidden">
            <PaperViewer
              comments={selectedReviewer === "all" ? allComments : currentReview?.comments || []}
              readOnly={true}
              activeCommentId={activeCommentId}
            />
          </div>

          {/* Right Side - Dashboard or Review Detail */}
          <div className="overflow-hidden">
            {selectedReviewer === "all" ? (
              <AuthorReviewDashboard reviews={reviewSummaries} />
            ) : (
              currentReview && (
                <ReviewSidebar
                  comments={currentReview.comments}
                  recommendation={currentReview.recommendation}
                  setRecommendation={() => {}}
                  originality={currentReview.originality}
                  setOriginality={() => {}}
                  methodology={currentReview.methodology}
                  setMethodology={() => {}}
                  significance={currentReview.significance}
                  setSignificance={() => {}}
                  generalComments={currentReview.generalComments}
                  setGeneralComments={() => {}}
                  onDeleteComment={() => {}}
                  onSubmitReview={() => {}}
                  onHoverComment={setActiveCommentId}
                  onClickComment={setActiveCommentId}
                  readOnly={true}
                />
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
