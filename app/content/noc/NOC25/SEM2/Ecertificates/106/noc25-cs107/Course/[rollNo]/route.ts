import { NextRequest, NextResponse } from "next/server";
import { PDFDocument } from "pdf-lib";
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

    // Read the certificate image from the public directory
    const imagePath = path.join(process.cwd(), "public", "certificate.jpg");
    const imageBytes = fs.readFileSync(imagePath);

    // Create a new PDF document
    const pdfDoc = await PDFDocument.create();
    
    // Embed the JPEG image
    const image = await pdfDoc.embedJpg(imageBytes);
    
    // Get image dimensions
    const { width, height } = image.scale(1);

    // Add a page with the same dimensions as the image
    const page = pdfDoc.addPage([width, height]);

    // Draw the image on the page
    page.drawImage(image, {
      x: 0,
      y: 0,
      width: width,
      height: height,
    });

    // Serialize the PDF document to bytes
    const pdfBytes = await pdfDoc.save();

    // Return the PDF response with proper headers to open in native viewer
    return new NextResponse(pdfBytes as any, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${rollNoParam}"`,
      },
    });
  } catch (error) {
    console.error("Error generating PDF:", error);
    return new NextResponse("Failed to generate PDF", { status: 500 });
  }
}
