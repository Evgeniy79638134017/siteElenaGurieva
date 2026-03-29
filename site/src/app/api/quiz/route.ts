import { NextResponse } from "next/server";
import { z } from "zod";

const quizSchema = z.object({
  email: z.string().email("Некорректный email"),
  name: z.string().min(1, "Имя обязательно"),
  concern: z.enum(["боли", "стресс", "малыш", "усталость"]),
  duration: z.string().optional(),
  tried: z.array(z.string()).optional(),
  format: z.string().optional(),
  consent: z.literal(true, { message: "Необходимо согласие на обработку ПДн" }),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = quizSchema.parse(body);

    // TODO: Save to Supabase (РФ-сервер для ПДн)
    // const { error } = await supabase.from("quiz_results").insert({
    //   email: data.email,
    //   concern: data.concern,
    //   duration: data.duration,
    //   tried: data.tried,
    //   preferred_format: data.format,
    //   pd_consent: true,
    //   pd_consent_date: new Date().toISOString(),
    // });

    // TODO: Save consent log
    // await supabase.from("consent_logs").insert({
    //   email: data.email,
    //   consent_type: "quiz",
    //   consent_text: "Согласие на обработку ПДн в соответствии с Политикой",
    // });

    // TODO: Subscribe to email series via Resend
    // await resend.contacts.create({ email: data.email, ... });

    console.log("[Quiz Submit]", {
      email: data.email,
      name: data.name,
      concern: data.concern,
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
