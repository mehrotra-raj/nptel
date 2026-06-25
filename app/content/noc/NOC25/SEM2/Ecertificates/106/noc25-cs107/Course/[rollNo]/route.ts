import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ rollNo: string }> }
) {
  try {
    const rollNoParam = (await params).rollNo;

    // We only want to handle .pdf requests
    if (!rollNoParam.endsWith(".pdf")) {
      return new NextResponse("Not Found", { status: 404 });
    }

    // Read the PDF from the public directory
    const pdfPath = path.join(process.cwd(), "public", "Cloud Computing_12317088.pdf.pdf");
    const pdfBytes = fs.readFileSync(pdfPath);

    // Return the PDF response with proper headers to open in native viewer
    return new NextResponse(pdfBytes as any, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${rollNoParam}"`,
      },
    });
  } catch (error) {
    console.error("Error serving PDF:", error);
    return new NextResponse("Failed to serve PDF", { status: 500 });
  }
}
