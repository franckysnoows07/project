import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface SupportFormData {
  name: string;
  email: string;
  productName?: string;
  category?: string;
  message: string;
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

    const formData: SupportFormData = await req.json();
    const ipAddress = req.headers.get("x-forwarded-for") || "unknown";
    const userAgent = req.headers.get("user-agent") || "unknown";

    if (formData.honeypot) {
      return new Response(
        JSON.stringify({ error: "Invalid submission" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!formData.name || !formData.email || !formData.message) {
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
      p_form_type: "support",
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
        form_type: "support",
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

        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "LUXIWAY <hello@luxiway.com>",
            to: ["hello@luxiway.com"],
            subject: `[LUXIWAY] Support Boutique${formData.productName ? ` – ${formData.productName}` : ""}`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #1e293b;">Nouvelle demande de support boutique</h2>
                <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                  <p><strong>Nom :</strong> ${formData.name}</p>
                  <p><strong>Email :</strong> ${formData.email}</p>
                  ${formData.productName ? `<p><strong>Produit :</strong> ${formData.productName}</p>` : ""}
                  ${formData.category ? `<p><strong>Catégorie :</strong> ${formData.category}</p>` : ""}
                  <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 15px 0;">
                  <p><strong>Message :</strong></p>
                  <p style="white-space: pre-wrap;">${formData.message}</p>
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
              ? "We received your request – LUXIWAY Shop"
              : "Nous avons reçu votre demande – Boutique LUXIWAY",
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #1e293b 0%, #475569 100%); padding: 30px; text-align: center;">
                  <h1 style="color: white; margin: 0;">LUXIWAY</h1>
                  <p style="color: #94a3b8; margin: 5px 0 0 0;">${isEnglish ? "Digital Shop" : "Boutique Digitale"}</p>
                </div>
                <div style="padding: 30px;">
                  <h2 style="color: #1e293b;">${isEnglish ? "Thank you for contacting us!" : "Merci de nous avoir contactés !"}</h2>
                  <p>${isEnglish 
                    ? "Our team will review your request and get back to you within 24 hours."
                    : "Notre équipe va étudier votre demande et vous répondra dans les 24 heures."}</p>
                  ${formData.productName ? `
                  <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="margin-top: 0;">${isEnglish ? "Your request:" : "Votre demande :"}</h3>
                    <p><strong>${isEnglish ? "Product:" : "Produit :"}</strong> ${formData.productName}</p>
                    <p style="white-space: pre-wrap;">${formData.message}</p>
                  </div>
                  ` : ""}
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
          ? "Request sent! You will receive a confirmation email."
          : "Demande envoyée ! Vous allez recevoir un email de confirmation.",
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
