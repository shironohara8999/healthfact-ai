import * as cheerio from "cheerio";

export interface ExtractedArticle {
  title: string;
  text: string;
  url: string;
}

export async function extractArticle(urlString: string): Promise<ExtractedArticle> {
  // Validate URL format
  let url: URL;
  try {
    url = new URL(urlString);
  } catch (error) {
    throw new Error("Invalid URL format. Please make sure to include http:// or https://");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Only http and https protocols are supported.");
  }

  try {
    // Fetch article with a timeout of 10 seconds
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(urlString, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.5",
      },
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Remove noise elements
    $("script, style, nav, footer, iframe, noscript, header, svg, select, option, button, form, aside, .comments, #comments, .footer, #footer, .nav, #nav, .header, #header, .sidebar, #sidebar, .ad, .ads, .menu, #menu, .advertisement, [role='banner'], [role='navigation'], [role='contentinfo']").remove();

    // Extract title
    let title = $("title").text().trim() || $("h1").first().text().trim() || "Untitled Article";
    title = title.replace(/\s+/g, " ");

    // Extract content
    const contentParts: string[] = [];

    // Check for common article container elements
    const articleElements = $("article, main, [role='main'], .post-content, .article-content, .entry-content, #article-body, .article-body, .main-content");
    
    if (articleElements.length > 0) {
      articleElements.find("p, h1, h2, h3, h4, h5, h6, li").each((_, elem) => {
        const text = $(elem).text().trim();
        if (text) {
          contentParts.push(text);
        }
      });
    } else {
      // Fallback: grab all direct paragraphs, headings, and list items
      $("p, h1, h2, h3, h4, h5, h6, li").each((_, elem) => {
        const text = $(elem).text().trim();
        if (text) {
          contentParts.push(text);
        }
      });
    }

    let fullText = contentParts.join("\n\n").trim();
    // Normalize spaces
    fullText = fullText.replace(/[ \t]+/g, " ");
    // Strip empty lines
    fullText = fullText.split("\n").map(l => l.trim()).filter(l => l.length > 0).join("\n\n");

    if (!fullText || fullText.length < 100) {
      // If we got very little text, maybe try body text clean up
      const bodyText = $("body").text().replace(/\s+/g, " ").trim();
      if (bodyText && bodyText.length > 100) {
        fullText = bodyText;
      } else {
        throw new Error("The webpage doesn't seem to contain enough readable text.");
      }
    }

    // Limit length to prevent extremely large inputs (max 30,000 characters)
    const MAX_CHAR_LENGTH = 30000;
    if (fullText.length > MAX_CHAR_LENGTH) {
      fullText = fullText.substring(0, MAX_CHAR_LENGTH) + "... [Truncated due to length]";
    }

    return {
      title,
      text: fullText,
      url: urlString,
    };
  } catch (error: any) {
    console.error("Cheerio extraction error:", error);
    let errorMessage = "We couldn't extract this page automatically. Paste the article text instead.";
    if (error.name === "AbortError") {
      errorMessage = "Request timed out while trying to fetch the article URL. Paste the article text instead.";
    } else if (error.message && !error.message.includes("HTTP error")) {
      errorMessage = `${error.message} Paste the article text instead.`;
    }
    throw new Error(errorMessage);
  }
}
