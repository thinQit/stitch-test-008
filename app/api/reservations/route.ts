import { NextResponse } from "next/server";
import { reservationSubmissionSchema } from "@/lib/validators";

// Accepts JSON-encoded data (NOT FormData)
// POST body: { name, email, phone, date, time, partySize, notes }
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = reservationSubmissionSchema.safeParse(body);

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
    // Forward reservation payload to OpenTable/Resy webhook or email pipeline.
    // const webhookUrl = process.env.RESERVATION_WEBHOOK_URL;
    // if (!webhookUrl) { ... }

    return NextResponse.json(
      {
        success: true,
        message: "Reservation request received successfully.",
        reservation: {
          name: data.name,
          email: data.email,
          date: data.date,
          time: data.time,
          partySize: data.partySize,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST /api/reservations error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}
