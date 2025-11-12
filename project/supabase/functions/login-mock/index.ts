import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface LoginMockData {
  email: string;
  password: string;
  language: string;
  honeypot?: string;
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

    const formData: LoginMockData = await req.json();
    const ipAddress = req.headers.get("x-forwarded-for") || "unknown";
    const userAgent = req.headers.get("user-agent") || "unknown";

    if (formData.honeypot) {
      return new Response(
        JSON.stringify({ error: "Invalid submission" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!formData.email || !formData.password) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { data: rateLimitCheck } = await supabase.rpc("check_rate_limit", {
      p_ip_address: ipAddress,
      p_form_type: "login",
      p_max_requests: 5,
    });

    if (!rateLimitCheck) {
      return new Response(
        JSON.stringify({ error: "Too many login attempts. Please try again later." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Store login attempt (sans le mot de passe)
    const { data: submission, error: dbError } = await supabase
      .from("form_submissions")
      .insert({
        form_type: "login",
        data: {
          email: formData.email,
          timestamp: new Date().toISOString(),
          language: formData.language,
        },
        email: formData.email,
        ip_address: ipAddress,
        user_agent: userAgent,
        language: formData.language || "fr",
      })
      .select()
      .single();

    if (dbError) throw dbError;

    // Send notification email to admin
    if (resendApiKey) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "LUXIWAY <hello@luxiway.com>",
            to: ["hello@luxiway.com"],
            subject: `[LUXIWAY] Tentative de connexion (mock) – ${formData.email}`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #1e293b;">Tentative de connexion (mode mock)</h2>
                <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 20px; border-radius: 8px; margin: 20px 0;">
                  <p><strong>⚠️ Attention :</strong> Ceci est une tentative de connexion en mode mock (dev).</p>
                  <p>L'authentification réelle Supabase Auth n'est pas activée.</p>
                </div>
                <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                  <p><strong>Email :</strong> ${formData.email}</p>
                  <p><strong>IP :</strong> ${ipAddress}</p>
                  <p><strong>User Agent :</strong> ${userAgent}</p>
                  <p><strong>Date :</strong> ${new Date().toLocaleString("fr-FR")}</p>
                </div>
                <p style="color: #64748b; font-size: 12px;">ID: ${submission.id}</p>
              </div>
            `,
          }),
        });

        await supabase
          .from("form_submissions")
          .update({
            email_sent: true,
            status: "processed",
            processed_at: new Date().toISOString(),
          })
          .eq("id", submission.id);
      } catch (emailError) {
        console.error("Email error:", emailError);
      }
    }

    // Mock response (always success for demo)
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: formData.language === "en" 
          ? "Login successful (mock mode)"
          : "Connexion réussie (mode mock)",
        isMock: true,
        user: {
          email: formData.email,
          name: "Demo User",
        },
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
