import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const image = formData.get("image") as File;

    if (!image) {
      return NextResponse.json(
        { error: "No image provided" },
        { status: 400 }
      );
    }

    // Simulate AI processing delay (1.5 to 3 seconds)
    const delay = Math.floor(Math.random() * 1500) + 1500;
    await new Promise((resolve) => setTimeout(resolve, delay));

    // Generate deterministic mock data based on file name or size to feel realistic
    const sumBytes = image.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + image.size;
    const isHighRisk = sumBytes % 3 === 0;
    const isModerate = sumBytes % 3 === 1;

    const riskLevel = isHighRisk ? "High" : isModerate ? "Moderate" : "Low";
    
    // Calculate somewhat random but realistic scores based on riskLevel
    let riskScore = 0;
    if (isHighRisk) riskScore = Math.floor(75 + (sumBytes % 20));
    else if (isModerate) riskScore = Math.floor(40 + (sumBytes % 30));
    else riskScore = Math.floor(5 + (sumBytes % 30));

    const confidence = Math.floor(82 + (sumBytes % 15)); // 82 to 97% confidence

    const data = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      fileName: image.name,
      fileSize: image.size,
      analysis: {
        riskLevel,
        riskScore,
        confidence,
        insights: [
          isHighRisk ? "Significant anomaly detected in macular region." : "Macular region appears within normal limits.",
          isHighRisk || isModerate ? "Traces of microaneurysms detected on peripheral scan." : "No signs of microaneurysms or hemorrhages.",
          "Optic disc ratios are within standard variance.",
          "Vascular network demonstrates regular branching patterns."
        ],
        factors: [
          { name: "Macular Edema", value: isHighRisk ? 85 : isModerate ? 45 : 12 },
          { name: "Drusen Deposits", value: isHighRisk ? 70 : isModerate ? 55 : 20 },
          { name: "Hemorrhage", value: isHighRisk ? 60 : isModerate ? 30 : 5 },
          { name: "Optic Cupping", value: isHighRisk ? 50 : isModerate ? 40 : 15 }
        ]
      }
    };

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Analysis Error:", error);
    return NextResponse.json(
      { error: "Failed to analyze image" },
      { status: 500 }
    );
  }
}
