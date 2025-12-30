"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { htmlToMarkdown } from "@/lib/html-to-markdown";
import { PaperViewer, Comment } from "@/components/PaperViewer";
import { ReviewSidebar } from "@/components/ReviewSidebar";

export default function PeerReviewPage() {
  const params = useParams();
  const [generalComments, setGeneralComments] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [originality, setOriginality] = useState("");
  const [methodology, setMethodology] = useState("");
  const [significance, setSignificance] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);

  const addComment = (newCommentData: Omit<Comment, "id">) => {
    const newComment: Comment = {
      ...newCommentData,
      id: Date.now().toString(),
    };
    setComments([...comments, newComment]);
  };

  const deleteComment = (id: string) => {
    setComments(comments.filter((c) => c.id !== id));
  };

  const handleSubmitReview = () => {
    // Convert HTML to Markdown for storage/export
    const generalCommentsMarkdown = htmlToMarkdown(generalComments);

    console.log({
      recommendation,
      originality,
      methodology,
      significance,
      generalComments, // HTML version
      generalCommentsMarkdown, // Markdown version
      comments,
    });
    alert("Review submitted successfully!");
  };

  return (
    <div className="fixed inset-0 top-[73px] overflow-hidden flex flex-col bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <div className="flex-1 flex flex-col overflow-hidden max-w-[1800px] mx-auto w-full px-6 py-6">
        <div className="mb-4 flex-shrink-0">
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            Peer Review: Paper #{params.id}
          </h1>
          <p className="text-muted-foreground">
            Review the submitted manuscript and provide your feedback
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-hidden min-h-0">
          {/* Left Side - Paper */}
          <div className="lg:col-span-2 overflow-hidden">
            <PaperViewer
              comments={comments}
              onAddComment={addComment}
              activeCommentId={activeCommentId}
            />
          </div>

          {/* Right Side - Review Form */}
          <div className="overflow-hidden">
            <ReviewSidebar
              comments={comments}
              recommendation={recommendation}
              setRecommendation={setRecommendation}
              originality={originality}
              setOriginality={setOriginality}
              methodology={methodology}
              setMethodology={setMethodology}
              significance={significance}
              setSignificance={setSignificance}
              generalComments={generalComments}
              setGeneralComments={setGeneralComments}
              onDeleteComment={deleteComment}
              onSubmitReview={handleSubmitReview}
              onHoverComment={setActiveCommentId}
              onClickComment={setActiveCommentId}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
