import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface PacksFormData {
  name: string;
  email: string;
  phone: string;
  packType: string;
  dates?: string;
  numberOfPeople?: number;
  message?: string;
  language: string;
  honeypot?: string;
  acceptPrivacy: boolean;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const supabase = createClient(supabaseUrl, supabaseKey);

    const formData: PacksFormData = await req.json();
    const ipAddress = req.headers.get("x-forwarded-for") || "unknown";
    const userAgent = req.headers.get("user-agent") || "unknown";

    if (formData.honeypot) {
      return new Response(
        JSON.stringify({ error: "Invalid submission" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!formData.name || !formData.email || !formData.phone || !formData.packType) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!formData.acceptPrivacy) {
      return new Response(
        JSON.stringify({ error: "Privacy policy must be accepted" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { data: rateLimitCheck } = await supabase.rpc("check_rate_limit", {
      p_ip_address: ipAddress,
      p_form_type: "packs",
    });

    if (!rateLimitCheck) {
      return new Response(
        JSON.stringify({ error: "Too many requests. Please try again later." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { data: submission, error: dbError } = await supabase
      .from("form_submissions")
      .insert({
        form_type: "packs",
        data: formData,
        email: formData.email,
        ip_address: ipAddress,
        user_agent: userAgent,
        language: formData.language || "fr",
      })
      .select()
      .single();

    if (dbError) throw dbError;

    let emailsSent = false;
    if (resendApiKey) {
      try {
        const isEnglish = formData.language === "en";
        const packNames: Record<string, any> = {
          bronze: { fr: "Pack Bronze", en: "Bronze Pack" },
          silver: { fr: "Pack Argent", en: "Silver Pack" },
          gold: { fr: "Pack Or", en: "Gold Pack" },
        };
        const packName = packNames[formData.packType.toLowerCase()]?.[formData.language] || formData.packType;

        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "LUXIWAY <hello@luxiway.com>",
            to: ["hello@luxiway.com"],
            subject: `[LUXIWAY] CAN 2025 – ${packName}`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #1e293b;">Nouvelle réservation Pack CAN 2025</h2>
                <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                  <p><strong>Nom :</strong> ${formData.name}</p>
                  <p><strong>Email :</strong> ${formData.email}</p>
                  <p><strong>Téléphone :</strong> ${formData.phone}</p>
                  <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 15px 0;">
                  <p><strong>Pack :</strong> ${packName}</p>
                  ${formData.dates ? `<p><strong>Dates souhaitées :</strong> ${formData.dates}</p>` : ""}
                  ${formData.numberOfPeople ? `<p><strong>Nombre de personnes :</strong> ${formData.numberOfPeople}</p>` : ""}
                  ${formData.message ? `<p><strong>Message :</strong></p><p style="white-space: pre-wrap;">${formData.message}</p>` : ""}
                </div>
                <p style="color: #64748b; font-size: 12px;">ID: ${submission.id}</p>
              </div>
            `,
          }),
        });

        const autoReplyResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "LUXIWAY <hello@luxiway.com>",
            to: [formData.email],
            subject: isEnglish 
              ? "Your CAN 2025 Pack booking – LUXIWAY"
              : "Votre réservation Pack CAN 2025 – LUXIWAY",
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #1e293b 0%, #475569 100%); padding: 30px; text-align: center;">
                  <h1 style="color: white; margin: 0;">LUXIWAY</h1>
                  <p style="color: #fbbf24; margin: 10px 0 0 0; font-size: 18px; font-weight: bold;">⚽ CAN 2025</p>
                </div>
                <div style="padding: 30px;">
                  <h2 style="color: #1e293b;">${isEnglish ? "Thank you for your booking request!" : "Merci pour votre demande de réservation !"}</h2>
                  <p>${isEnglish 
                    ? "We have received your request for the CAN 2025 pack and will contact you within 24 hours to confirm all details."
                    : "Nous avons bien reçu votre demande de pack CAN 2025 et vous contacterons dans les 24 heures pour confirmer tous les détails."}</p>
                  <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="margin-top: 0;">${isEnglish ? "Your booking:" : "Votre réservation :"}</h3>
                    <p><strong>Pack :</strong> ${packName}</p>
                    ${formData.dates ? `<p><strong>${isEnglish ? "Dates:" : "Dates :"}</strong> ${formData.dates}</p>` : ""}
                    ${formData.numberOfPeople ? `<p><strong>${isEnglish ? "People:" : "Personnes :"}</strong> ${formData.numberOfPeople}</p>` : ""}
                  </div>
                  <p>${isEnglish ? "Best regards," : "Cordialement,"}<br><strong>L'équipe LUXIWAY</strong></p>
                  <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;">
                  <p style="color: #64748b; font-size: 12px;">
                    Email: hello@luxiway.com | Tel: +33 6 01 96 33 52
                  </p>
                </div>
              </div>
            `,
          }),
        });

        emailsSent = autoReplyResponse.ok;

        await supabase
          .from("form_submissions")
          .update({
            email_sent: true,
            auto_reply_sent: autoReplyResponse.ok,
            status: "processed",
            processed_at: new Date().toISOString(),
          })
          .eq("id", submission.id);
      } catch (emailError) {
        console.error("Email error:", emailError);
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: formData.language === "en" 
          ? "Booking request sent! You will receive a confirmation email."
          : "Demande de réservation envoyée ! Vous allez recevoir un email de confirmation.",
        emailsSent,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: "An error occurred. Please contact us at hello@luxiway.com" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
