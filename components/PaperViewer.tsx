"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export interface Comment {
  id: string;
  text: string;
  category: string;
  selectedText: string;
  startOffset: number;
  endOffset: number;
  elementId: string;
  startContainerPath: number[];
  endContainerPath: number[];
  startTextOffset: number;
  endTextOffset: number;
  reviewerId?: string;
}

interface PaperViewerProps {
  comments: Comment[];
  activeCommentId?: string | null;
  onAddComment?: (comment: Omit<Comment, "id">) => void;
  readOnly?: boolean;
}

export function PaperViewer({ comments, activeCommentId, onAddComment, readOnly = false }: PaperViewerProps) {
  const paperRef = useRef<HTMLDivElement>(null);
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [popoverPosition, setPopoverPosition] = useState<{ x: number; y: number } | null>(null);
  const [selectedText, setSelectedText] = useState("");
  const [commentText, setCommentText] = useState("");
  const [commentCategory, setCommentCategory] = useState("");
  const [selectionData, setSelectionData] = useState<{
    startOffset: number;
    endOffset: number;
    elementId: string;
    startContainerPath: number[];
    endContainerPath: number[];
    startTextOffset: number;
    endTextOffset: number;
  } | null>(null);

  // Helper function to get the path of a node relative to a root element
  const getNodePath = (node: Node, root: Node): number[] => {
    const path: number[] = [];
    let current: Node | null = node;

    while (current && current !== root) {
      const parent: Node | null = current.parentNode;
      if (parent) {
        const index = Array.from(parent.childNodes).indexOf(current as ChildNode);
        path.unshift(index);
        current = parent;
      } else {
        break;
      }
    }

    return path;
  };

  // Helper function to get a node from a path
  const getNodeFromPath = (root: Node, path: number[]): Node | null => {
    let current: Node | null = root;

    for (const index of path) {
      if (current && current.childNodes[index]) {
        current = current.childNodes[index];
      } else {
        return null;
      }
    }

    return current;
  };

  useEffect(() => {
    if (readOnly) return;

    const handleTextSelection = () => {
      const selection = window.getSelection();
      if (selection && selection.toString().trim() && paperRef.current) {
        const selectedText = selection.toString();
        const range = selection.getRangeAt(0);

        // Get the parent element that contains the selection
        const container = range.commonAncestorContainer;
        const parentElement =
          container.nodeType === 3
            ? container.parentElement
            : (container as HTMLElement);

        if (parentElement && paperRef.current.contains(parentElement)) {
          const elementId =
            parentElement.id ||
            parentElement.closest("[id]")?.id ||
            "paper-body";

          // Store the precise path to the start and end containers
          const startContainerPath = getNodePath(
            range.startContainer,
            paperRef.current
          );
          const endContainerPath = getNodePath(
            range.endContainer,
            paperRef.current
          );

          // Get the position of the selection for the popover
          const rangeRect = range.getBoundingClientRect();
          const popoverX = rangeRect.left + rangeRect.width / 2;
          const popoverY = rangeRect.top - 10; // Position slightly above the selection

          setSelectedText(selectedText);
          setSelectionData({
            startOffset: range.startOffset,
            endOffset: range.endOffset,
            elementId: elementId,
            startContainerPath,
            endContainerPath,
            startTextOffset: range.startOffset,
            endTextOffset: range.endOffset,
          });
          setPopoverPosition({ x: popoverX, y: popoverY });
          setShowCommentForm(true);
        }
      }
    };

    document.addEventListener("mouseup", handleTextSelection);
    return () => document.removeEventListener("mouseup", handleTextSelection);
  }, [readOnly]);

  const handleAddComment = () => {
    if (commentText.trim() && selectedText && selectionData && onAddComment) {
      onAddComment({
        text: commentText,
        category: commentCategory || "general",
        selectedText: selectedText,
        startOffset: selectionData.startOffset,
        endOffset: selectionData.endOffset,
        elementId: selectionData.elementId,
        startContainerPath: selectionData.startContainerPath,
        endContainerPath: selectionData.endContainerPath,
        startTextOffset: selectionData.startTextOffset,
        endTextOffset: selectionData.endTextOffset,
      });
      setCommentText("");
      setCommentCategory("");
      setSelectedText("");
      setShowCommentForm(false);
      setSelectionData(null);
      setPopoverPosition(null);
    }
  };

  // Effect to handle highlighting based on activeCommentId
  useEffect(() => {
    // Remove any existing highlights first
    if (paperRef.current) {
      const existingHighlights = paperRef.current.querySelectorAll(`[data-highlight-id]`);
      existingHighlights.forEach((span) => {
        const parent = span.parentNode;
        if (parent) {
          while (span.firstChild) {
            parent.insertBefore(span.firstChild, span);
          }
          parent.removeChild(span);
          parent.normalize();
        }
      });
    }

    // If there is an active comment, highlight it
    if (activeCommentId && paperRef.current) {
      const comment = comments.find((c) => c.id === activeCommentId);
      if (comment) {
        highlightText(comment);
      }
    }
  }, [activeCommentId]);

  const highlightText = (comment: Comment) => {
    if (!paperRef.current) return;

    try {
      // Try method 1: Use stored paths
      let range: Range | null = null;
      
      const startContainer = getNodeFromPath(
        paperRef.current,
        comment.startContainerPath
      );
      const endContainer = getNodeFromPath(
        paperRef.current,
        comment.endContainerPath
      );

      if (startContainer && endContainer &&
          startContainer.nodeType === 3 && endContainer.nodeType === 3) {
        const startLength = (startContainer as Text).length;
        const endLength = (endContainer as Text).length;

        if (comment.startTextOffset <= startLength && comment.endTextOffset <= endLength) {
          range = document.createRange();
          range.setStart(startContainer, comment.startTextOffset);
          range.setEnd(endContainer, comment.endTextOffset);
        }
      }

      // Method 2: Fallback - search for the text in the paper
      if (!range && comment.selectedText) {
        console.log("Using fallback text search for comment", comment.id);
        const walker = document.createTreeWalker(
          paperRef.current,
          NodeFilter.SHOW_TEXT,
          null
        );

        let node: Node | null;
        let foundStart = false;
        
        while ((node = walker.nextNode())) {
          const textContent = node.textContent || "";
          const index = textContent.indexOf(comment.selectedText);
          
          if (index !== -1) {
            range = document.createRange();
            range.setStart(node, index);
            range.setEnd(node, index + comment.selectedText.length);
            foundStart = true;
            break;
          }
        }

        if (!foundStart) {
          console.warn("Could not find text to highlight:", comment.selectedText.substring(0, 50));
          return;
        }
      }

      if (!range) {
        console.warn("Could not create range for comment", comment.id);
        return;
      }

      // Create a highlight span
      const highlightSpan = document.createElement("span");
      highlightSpan.style.backgroundColor = "rgba(255, 235, 59, 0.5)";
      highlightSpan.style.transition = "background-color 0.2s";
      highlightSpan.setAttribute("data-highlight-id", comment.id);

      // Wrap the range content in the highlight span
      try {
        range.surroundContents(highlightSpan);
      } catch {
        try {
          const fragment = range.extractContents();
          highlightSpan.appendChild(fragment);
          range.insertNode(highlightSpan);
        } catch (innerError) {
          console.error("Could not insert highlight span:", innerError);
        }
      }

      // Scroll the highlighted element into view
      setTimeout(() => {
        highlightSpan.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }, 100);
    } catch (error) {
      console.error("Error highlighting text for comment", comment.id, error);
    }
  };

  // No longer need removeHighlight exposed, as the effect handles cleanup

  
  return (
    <>
      <Card className="h-full flex flex-col">
        <CardHeader className="flex-shrink-0">
          <CardTitle>Submitted Manuscript</CardTitle>
          <CardDescription>
            {readOnly ? "View reviewer comments" : "Select text to add inline comments"}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden">
          <ScrollArea className="h-full pr-4">
            <div
              ref={paperRef}
              className="prose prose-sm dark:prose-invert max-w-none"
              // We need to listen to hover events from the sidebar somehow.
              // Or we can just export the highlight logic.
              // For now, let's just render the paper.
            >
              {/* Mock Academic Paper Content */}
              <div className="space-y-6">
                      <div className="text-center border-b pb-6">
                        <h1 className="text-2xl font-bold mb-3" id="title">
                          Machine Learning Approaches to Natural Language
                          Processing: A Comprehensive Survey
                        </h1>
                        <div className="text-sm text-muted-foreground space-y-1">
                          <p id="authors">
                            <strong>Authors:</strong> Dr. Sarah Johnson¹, Dr.
                            Michael Chen²
                          </p>
                          <p id="affiliations">
                            <em>
                              ¹Department of Computer Science, MIT
                              <br />
                              ²School of Information, Stanford University
                            </em>
                          </p>
                        </div>
                      </div>

                      <section>
                        <h2
                          className="text-xl font-bold mb-3"
                          id="abstract-heading"
                        >
                          Abstract
                        </h2>
                        <p
                          className="text-justify leading-relaxed"
                          id="abstract-body"
                        >
                          Natural Language Processing (NLP) has experienced
                          remarkable progress in recent years, primarily driven
                          by advances in machine learning and deep learning
                          architectures. This paper provides a comprehensive
                          survey of machine learning approaches applied to NLP
                          tasks, including text classification, named entity
                          recognition, machine translation, and sentiment
                          analysis. We examine the evolution from traditional
                          statistical methods to modern transformer-based
                          architectures, analyzing their strengths, limitations,
                          and practical applications. Our analysis reveals that
                          while transformer models achieve state-of-the-art
                          performance across multiple benchmarks, significant
                          challenges remain in terms of computational
                          efficiency, interpretability, and generalization to
                          low-resource languages.
                        </p>
                      </section>

                      <section>
                        <h2
                          className="text-xl font-bold mb-3"
                          id="intro-heading"
                        >
                          1. Introduction
                        </h2>
                        <p
                          className="text-justify leading-relaxed mb-3"
                          id="intro-p1"
                        >
                          The field of Natural Language Processing has undergone
                          a paradigm shift with the introduction of neural
                          network architectures. Traditional approaches, which
                          relied heavily on hand-crafted features and linguistic
                          rules, have been largely superseded by data-driven
                          machine learning methods that can automatically learn
                          representations from large text corpora.
                        </p>
                        <p
                          className="text-justify leading-relaxed mb-3"
                          id="intro-p2"
                        >
                          Recent developments in deep learning, particularly the
                          transformer architecture introduced by Vaswani et al.
                          (2017), have revolutionized the field. Models such as
                          BERT, GPT, and their variants have achieved remarkable
                          performance across a wide range of NLP tasks,
                          demonstrating capabilities that approach and sometimes
                          exceed human-level performance on specific benchmarks.
                        </p>
                        <p
                          className="text-justify leading-relaxed"
                          id="intro-p3"
                        >
                          This survey aims to provide researchers and
                          practitioners with a comprehensive overview of machine
                          learning approaches in NLP, from foundational concepts
                          to cutting-edge techniques. We discuss the theoretical
                          underpinnings, practical implementations, and future
                          directions of this rapidly evolving field.
                        </p>
                      </section>

                      <section>
                        <h2
                          className="text-xl font-bold mb-3"
                          id="background-heading"
                        >
                          2. Background and Related Work
                        </h2>
                        <p
                          className="text-justify leading-relaxed mb-3"
                          id="background-p1"
                        >
                          The history of NLP can be traced back to the 1950s,
                          with early rule-based systems that attempted to
                          translate between languages using predefined
                          grammatical rules. The 1990s saw a shift towards
                          statistical methods, with the introduction of Hidden
                          Markov Models (HMMs) and probabilistic context-free
                          grammars.
                        </p>
                        <p
                          className="text-justify leading-relaxed"
                          id="background-p2"
                        >
                          The advent of word embeddings, particularly Word2Vec
                          and GloVe, marked a significant milestone by enabling
                          the representation of words as dense vectors in a
                          continuous space. These representations captured
                          semantic relationships between words and provided a
                          foundation for subsequent neural network
                          architectures.
                        </p>
                      </section>

                      <section>
                        <h2
                          className="text-xl font-bold mb-3"
                          id="methods-heading"
                        >
                          3. Methodology
                        </h2>
                        <p
                          className="text-justify leading-relaxed mb-3"
                          id="methods-p1"
                        >
                          Our survey methodology involved a systematic review of
                          over 200 peer-reviewed publications from top-tier
                          conferences and journals in the field of NLP and
                          machine learning. We focused on papers published
                          between 2015 and 2024, covering the period of rapid
                          advancement in deep learning approaches.
                        </p>
                        <p
                          className="text-justify leading-relaxed"
                          id="methods-p2"
                        >
                          We categorized the approaches into several key areas:
                          sequence modeling, attention mechanisms, pre-training
                          strategies, and transfer learning. For each category,
                          we analyzed the underlying architectures, training
                          procedures, and evaluation metrics used to assess
                          performance.
                        </p>
                      </section>

                      <section>
                        <h2
                          className="text-xl font-bold mb-3"
                          id="results-heading"
                        >
                          4. Results and Discussion
                        </h2>
                        <p
                          className="text-justify leading-relaxed mb-3"
                          id="results-p1"
                        >
                          Our analysis reveals several key trends in the
                          development of machine learning approaches for NLP.
                          First, the shift from recurrent architectures (RNNs,
                          LSTMs) to transformer-based models has led to
                          significant improvements in both performance and
                          training efficiency. The self-attention mechanism
                          allows models to capture long-range dependencies more
                          effectively than traditional sequential processing.
                        </p>
                        <p
                          className="text-justify leading-relaxed"
                          id="results-p2"
                        >
                          Second, pre-training on large unlabeled corpora
                          followed by fine-tuning on specific tasks has emerged
                          as the dominant paradigm. This approach enables models
                          to leverage vast amounts of text data and transfer
                          knowledge across different NLP tasks, significantly
                          reducing the need for task-specific labeled data.
                        </p>
                      </section>

                      <section>
                        <h2
                          className="text-xl font-bold mb-3"
                          id="conclusion-heading"
                        >
                          5. Conclusion
                        </h2>
                        <p
                          className="text-justify leading-relaxed"
                          id="conclusion-body"
                        >
                          This survey has examined the landscape of machine
                          learning approaches in natural language processing,
                          highlighting the transformative impact of deep
                          learning and transformer architectures. While current
                          models achieve impressive performance on many tasks,
                          important challenges remain, including computational
                          costs, environmental impact, bias in training data,
                          and limited performance on low-resource languages.
                          Future research should focus on developing more
                          efficient architectures, improving model
                          interpretability, and ensuring equitable performance
                          across diverse linguistic contexts.
                        </p>
                      </section>
                    </div>
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Floating Comment Popover */}
      {showCommentForm && selectedText && popoverPosition && !readOnly && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => {
              setShowCommentForm(false);
              setSelectedText("");
              setCommentText("");
              setCommentCategory("");
              setPopoverPosition(null);
            }}
          />

          <div
            className="fixed z-50 w-96 transform -translate-x-1/2"
            style={{
              left: `${popoverPosition.x}px`,
              top: `${popoverPosition.y}px`,
              transform: "translate(-50%, -100%)",
            }}
          >
            <Card className="border-2 border-primary shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Add Inline Comment</CardTitle>
                <CardDescription className="text-xs">
                  &quot;{selectedText.substring(0, 50)}
                  {selectedText.length > 50 ? "..." : ""}&quot;
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="popover-category" className="text-xs">
                    Category
                  </Label>
                  <Select
                    value={commentCategory}
                    onValueChange={setCommentCategory}
                  >
                    <SelectTrigger id="popover-category" className="h-8">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="methodology">Methodology</SelectItem>
                      <SelectItem value="clarity">Clarity</SelectItem>
                      <SelectItem value="accuracy">Accuracy</SelectItem>
                      <SelectItem value="suggestion">Suggestion</SelectItem>
                      <SelectItem value="general">General</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="popover-comment" className="text-xs">
                    Comment
                  </Label>
                  <Textarea
                    id="popover-comment"
                    placeholder="Enter your comment..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    rows={3}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowCommentForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button size="sm" onClick={handleAddComment}>
                    Add Comment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </>
  );
}
