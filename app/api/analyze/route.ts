import { NextResponse } from "next/server";
import { z } from "zod";
import { extractArticle } from "@/lib/extractArticle";
import { analyzeContent } from "@/lib/gemini";

// Schema for input request validation
const RequestSchema = z.object({
  text: z.string().optional(),
  url: z.string().optional(),
}).refine((data) => (data.text && data.text.trim().length > 0) || (data.url && data.url.trim().length > 0), {
  message: "Please provide either article text or a valid URL to analyze.",
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validation = RequestSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const { text, url } = validation.data;
    let contentToAnalyze = "";
    let sourceMeta = null;

    // Handle URL extraction if URL is provided
    if (url) {
      try {
        const extracted = await extractArticle(url);
        contentToAnalyze = `Title: ${extracted.title}\n\nContent:\n${extracted.text}`;
        sourceMeta = {
          url: extracted.url,
          title: extracted.title,
        };
      } catch (err: any) {
        return NextResponse.json(
          { success: false, error: err.message || "Failed to extract text from URL." },
          { status: 422 } // Unprocessable Entity
        );
      }
    } else if (text) {
      contentToAnalyze = text.trim();
      
      // Basic length check for pasted text
      if (contentToAnalyze.length < 50) {
        return NextResponse.json(
          { success: false, error: "The provided text is too short. Please paste at least 50 characters of content." },
          { status: 400 }
        );
      }
    }

    // Call Gemini API to perform structured analysis
    const analysisResult = await analyzeContent(contentToAnalyze);

    return NextResponse.json({
      success: true,
      data: analysisResult,
      source: sourceMeta,
    });
  } catch (error: any) {
    console.error("API Route Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "An error occurred while analyzing the content." },
      { status: 500 }
    );
  }
}
