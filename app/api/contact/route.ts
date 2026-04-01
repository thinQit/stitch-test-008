import { NextResponse } from "next/server";
import { contactSubmissionSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid request payload",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Integration-ready placeholder:
    // Send `data` to email provider (e.g., Resend) or CRM webhook.
    // const resendApiKey = process.env.RESEND_API_KEY;
    // if (!resendApiKey) { ... }

    return NextResponse.json(
      {
        success: true,
        message: "Contact request received successfully.",
        submission: {
          name: data.name,
          email: data.email,
          topic: data.topic,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}
