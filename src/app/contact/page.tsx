import { Mail } from "lucide-react";
import ContactForm from "./ContactForm";

export const metadata = {
  title: "Contact | Monarch Housing Partners",
  description:
    "Get in touch with Monarch Housing Partners — for housing support, partnerships, or general inquiries about our affordable housing mission in Maryland.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-28 pb-12 bg-[#1D3557] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 60%, #C8A96B 0%, transparent 50%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-[#C8A96B] text-xs font-semibold tracking-widest uppercase mb-4">
            Get In Touch
          </p>
          <h1
            className="text-5xl lg:text-6xl text-white leading-tight max-w-xl mx-auto mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            We&apos;d Love to Hear From You
          </h1>
          <p className="text-white/70 text-lg max-w-lg mx-auto leading-relaxed">
            Whether you are a resident seeking housing support, a partner organization, or an individual who believes in our mission — reach out today.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-12 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Info */}
            <div>
              <p className="text-[#C8A96B] text-xs font-semibold tracking-widest uppercase mb-4">
                Contact Information
              </p>
              <h2
                className="text-3xl text-[#1D3557] mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Connect With Monarch Housing Partners
              </h2>
              <div className="h-0.5 w-20 bg-gradient-to-r from-[#C8A96B] to-transparent mb-8" />

              <div className="space-y-6 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#1D3557]/5 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-[#C8A96B]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#1D3557] mb-1">Email</div>
                    <a
                      href="mailto:info@monarchhp.org"
                      className="text-[#2F2F2F]/70 text-sm hover:text-[#C8A96B] transition-colors"
                    >
                      info@monarchhp.org
                    </a>
                  </div>
                </div>
              </div>

              {/* How we can help */}
              <div className="bg-[rgba(220,201,163,0.12)] border border-[#EAE6DD] rounded-2xl p-8">
                <h3
                  className="text-xl text-[#1D3557] mb-4"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  How We Can Help
                </h3>
                <ul className="space-y-3">
                  {[
                    "Partnership and collaboration opportunities",
                    "Volunteer and community involvement",
                    "General questions about our mission",
                    "Media and press inquiries",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#2F2F2F]/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96B] mt-1.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <div>
              <div className="bg-white rounded-3xl border border-[#EAE6DD] shadow-sm p-8 lg:p-10">
                <h3
                  className="text-2xl text-[#1D3557] mb-6"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Send Us a Message
                </h3>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
