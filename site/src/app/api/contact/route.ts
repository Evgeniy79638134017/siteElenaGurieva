import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(1, "Имя обязательно"),
  email: z.string().email("Некорректный email"),
  message: z.string().min(10, "Сообщение слишком короткое"),
  consent: z.literal(true, { message: "Необходимо согласие на обработку ПДн" }),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = contactSchema.parse(body);

    // TODO: Save to Supabase (РФ-сервер для ПДн)
    // await supabase.from("contact_submissions").insert({
    //   name: data.name,
    //   email: data.email,
    //   message: data.message,
    //   pd_consent: true,
    //   pd_consent_date: new Date().toISOString(),
    // });

    // TODO: Save consent log
    // await supabase.from("consent_logs").insert({
    //   email: data.email,
    //   consent_type: "contact",
    //   consent_text: "Согласие на обработку ПДн",
    // });

    // TODO: Send notification to doctor via Resend or Telegram

    console.log("[Contact Form]", {
      name: data.name,
      email: data.email,
      messageLength: data.message.length,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Ошибка валидации", details: error.issues },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Внутренняя ошибка сервера" },
      { status: 500 }
    );
  }
}
