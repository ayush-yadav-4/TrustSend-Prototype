import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const txId = searchParams.get("txId")

  if (!txId) {
    return NextResponse.json({ error: "Transaction ID required" }, { status: 400 })
  }

  return NextResponse.json({
    title: "TrustSend Insurance Terms & Conditions",
    insurer: "TrustSend Insurance Partners (Demo)",
    bullets: [
      "Coverage applies to authorized P2P payments lost due to fraud, scams, or nondelivery of goods/services",
      "Maximum coverage limit: $1,000 per transaction",
      "Zero deductible for eligible claims",
      "Claims must be filed within 30 days of the incident",
      "Excludes business-to-business invoices, cash advances, and cryptocurrency purchases",
      "Coverage is subject to verification and investigation",
      "Premium is non-refundable once payment is processed",
    ],
    pdfUrl: "/documents/terms-demo.pdf",
    txId,
  })
}
