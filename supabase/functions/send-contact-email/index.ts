
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactEmailRequest {
  name: string;
  email: string;
  company: string;
  message: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, company, message }: ContactEmailRequest = await req.json();

    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ error: "Name, email, and message are required" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Logo URL - using a publicly accessible URL for the logo
    const logoUrl = "https://meta-realm.xyz/lovable-uploads/2210f57c-011c-473a-8d01-a6f3c74289ce.png";

    // Send email to site owner
    const emailToOwner = await resend.emails.send({
      from: "MetaRealm <contact@meta-realm.xyz>",
      reply_to: email,
      to: ["digitstak@meta-realm.xyz"],
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="text-align: center; margin-bottom: 20px;">
            <img src="${logoUrl}" alt="MetaRealm Logo" style="max-height: 80px; width: auto;" />
          </div>
          <h1 style="color: #d4af37; text-align: center;">New Contact Form Submission</h1>
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 5px;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Company:</strong> ${company || "Not provided"}</p>
            <p><strong>Message:</strong></p>
            <p>${message}</p>
          </div>
          <p style="color: #666; font-size: 12px; text-align: center; margin-top: 20px;">© ${new Date().getFullYear()} MetaRealm Gaming Agency</p>
        </div>
      `,
    });

    // Send confirmation email to the person who submitted the form
    const confirmationEmail = await resend.emails.send({
      from: "MetaRealm <contact@meta-realm.xyz>",
      to: [email],
      subject: "Thank you for contacting MetaRealm",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="text-align: center; margin-bottom: 20px;">
            <img src="${logoUrl}" alt="MetaRealm Logo" style="max-height: 80px; width: auto;" />
          </div>
          <h1 style="color: #d4af37; text-align: center;">Thank you for contacting us!</h1>
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 5px;">
            <p>Hello ${name},</p>
            <p>We've received your message and will get back to you as soon as possible.</p>
            <p>Here's a copy of what you submitted:</p>
            <p><strong>Message:</strong> ${message}</p>
            <p>Best regards,<br>The MetaRealm Team</p>
          </div>
          <p style="color: #666; font-size: 12px; text-align: center; margin-top: 20px;">© ${new Date().getFullYear()} MetaRealm Gaming Agency</p>
        </div>
      `,
    });

    console.log("Emails sent successfully:", emailToOwner, confirmationEmail);

    return new Response(
      JSON.stringify({ 
        success: true,
        ownerEmail: emailToOwner,
        confirmationEmail: confirmationEmail
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
