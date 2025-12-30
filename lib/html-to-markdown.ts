/**
 * Simple utility to convert HTML to Markdown
 * This is a basic implementation for common formatting elements
 */
export function htmlToMarkdown(html: string): string {
  let markdown = html;

  // Convert headings
  markdown = markdown.replace(/<h1>(.*?)<\/h1>/gi, "# $1\n\n");
  markdown = markdown.replace(/<h2>(.*?)<\/h2>/gi, "## $1\n\n");
  markdown = markdown.replace(/<h3>(.*?)<\/h3>/gi, "### $1\n\n");
  markdown = markdown.replace(/<h4>(.*?)<\/h4>/gi, "#### $1\n\n");
  markdown = markdown.replace(/<h5>(.*?)<\/h5>/gi, "##### $1\n\n");
  markdown = markdown.replace(/<h6>(.*?)<\/h6>/gi, "###### $1\n\n");

  // Convert bold and italic
  markdown = markdown.replace(/<strong>(.*?)<\/strong>/gi, "**$1**");
  markdown = markdown.replace(/<b>(.*?)<\/b>/gi, "**$1**");
  markdown = markdown.replace(/<em>(.*?)<\/em>/gi, "*$1*");
  markdown = markdown.replace(/<i>(.*?)<\/i>/gi, "*$1*");

  // Convert links
  markdown = markdown.replace(
    /<a\s+(?:[^>]*?\s+)?href="([^"]*)"[^>]*>(.*?)<\/a>/gi,
    "[$2]($1)"
  );

  // Convert lists
  markdown = markdown.replace(/<ul>([\s\S]*?)<\/ul>/gi, (match, content) => {
    return (
      content
        .replace(/<li>(.*?)<\/li>/gi, "- $1\n")
        .replace(/<\/?p>/gi, "") + "\n"
    );
  });

  markdown = markdown.replace(/<ol>([\s\S]*?)<\/ol>/gi, (match, content) => {
    let counter = 0;
    return (
      content
        .replace(/<li>(.*?)<\/li>/gi, () => {
          counter++;
          return `${counter}. $1\n`;
        })
        .replace(/<\/?p>/gi, "") + "\n"
    );
  });

  // Convert code blocks
  markdown = markdown.replace(
    /<pre><code>([\s\S]*?)<\/code><\/pre>/gi,
    "```\n$1\n```\n\n"
  );

  // Convert inline code
  markdown = markdown.replace(/<code>(.*?)<\/code>/gi, "`$1`");

  // Convert blockquotes
  markdown = markdown.replace(/<blockquote>([\s\S]*?)<\/blockquote>/gi, (match, content) => {
    return content
      .split("\n")
      .map((line: string) => `> ${line}`)
      .join("\n") + "\n\n";
  });

  // Convert paragraphs
  markdown = markdown.replace(/<p>(.*?)<\/p>/gi, "$1\n\n");

  // Convert line breaks
  markdown = markdown.replace(/<br\s*\/?>/gi, "\n");

  // Remove remaining HTML tags
  markdown = markdown.replace(/<[^>]*>/g, "");

  // Decode HTML entities
  markdown = markdown
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

  // Clean up extra newlines
  markdown = markdown.replace(/\n{3,}/g, "\n\n").trim();

  return markdown;
}

