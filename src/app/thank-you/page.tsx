import { ShieldCheck, Building2, Home, ArrowRight } from "lucide-react";

const GIVE_URL =
  "https://www.zeffy.com/en-US/donation-form/friendraising-holiday-party";

export const metadata = {
  title: "Thank You | Monarch Housing Partners",
  description:
    "Thank you to everyone who came to Bernard's Friendraising Holiday Party. Together we raised over $3,950 for affordable housing in Maryland.",
  openGraph: {
    title: "Thank you, friends. | Monarch Housing Partners",
    description:
      "Together we raised over $3,950 for Monarch Housing Partners at Bernard's Friendraising Holiday Party.",
    type: "website",
  },
};

const pillars = [
  {
    icon: ShieldCheck,
    title: "Preserve affordability",
    desc: "We protect the affordable apartments Maryland already has, so neighbors aren’t priced out of their communities.",
  },
  {
    icon: Building2,
    title: "Develop with partners",
    desc: "We team up with mission-aligned developers, community organizations and public agencies to add new affordable homes.",
  },
  {
    icon: Home,
    title: "Acquire and rehabilitate",
    desc: "We turn substandard or at-risk apartments into safe, quality homes that stay affordable.",
  },
];

export default function ThankYouPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-12 bg-[#1D3557] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 30%, #C8A96B 0%, transparent 50%)",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center flex flex-col items-center">
          <p className="text-[#C8A96B] text-xs font-semibold tracking-widest uppercase mb-3">
            Bernard’s Friendraising Holiday Party
          </p>
          <h1
            className="text-5xl lg:text-7xl text-white leading-tight mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Thank you, friends.
          </h1>
          <p className="text-white/80 text-lg lg:text-xl leading-relaxed max-w-2xl">
            You came, you celebrated, and you gave. Together, we turned a
            holiday gathering into real support for affordable homes in
            Maryland.
          </p>

          <div className="mt-6 px-10 sm:px-14 py-6 border border-[#C8A96B]/70 rounded-2xl flex flex-col items-center gap-2 bg-white/5">
            <p className="text-[#C8A96B] text-xs font-semibold tracking-widest uppercase">
              Together we raised over
            </p>
            <p
              className="text-white text-7xl lg:text-8xl font-bold leading-none tracking-tight tabular-nums"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              $3,950
            </p>
            <p className="text-white/80 text-base lg:text-lg">
              for Monarch Housing Partners
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-12 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto mb-8 text-center">
            <p className="text-[#C8A96B] text-xs font-semibold tracking-widest uppercase mb-4">
              About Monarch Housing Partners
            </p>
            <h2
              className="text-4xl lg:text-5xl text-[#1D3557] leading-tight mb-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Safe, quality homes people can afford
            </h2>
            <div className="h-0.5 w-20 bg-gradient-to-r from-[#C8A96B] to-transparent mb-5 mx-auto" />
            <p className="text-[#2F2F2F]/80 text-lg leading-relaxed">
              Monarch Housing Partners is a 501(c)(3) nonprofit based in Prince
              George’s County with a mission to make housing affordable all
              across Maryland. We do this by acquiring, rehabilitating,
              developing and preserving affordable housing so that low- and
              moderate-income individuals and families have a stable place to
              call home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="card-hover bg-white border border-[#EAE6DD] rounded-2xl p-6 text-center"
              >
                <Icon
                  className="w-9 h-9 text-[#1D3557] mb-3 mx-auto"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <h3
                  className="text-xl text-[#1D3557] mb-2"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {title}
                </h3>
                <p className="text-[#2F2F2F]/80 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Letter */}
      <section className="py-12 bg-white border-y border-[#EAE6DD]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <p className="text-[#C8A96B] text-xs font-semibold tracking-widest uppercase mb-4">
            Letter from the Executive Director
          </p>
          <div className="h-0.5 w-20 bg-gradient-to-r from-[#C8A96B] to-transparent mb-6" />

          <div className="space-y-4 text-[#2F2F2F]/85 text-lg lg:text-xl leading-relaxed">
            <p>Hi friends,</p>
            <p>
              I have to be honest with you: I’m still in awe. While planning my
              annual holiday party this year, I thought it would be a great
              opportunity to do a small launch party and fundraiser for
              MonarchHP. I hoped a few friends would come, hear about what we’re
              building, and maybe believe in it with us. What happened instead
              was so much more. You showed up, you listened, you asked
              questions, and you gave. Our goal for the evening was originally
              $2,000, but I quickly learned that goal didn’t align with the
              support system I had. So we raised the goal to $3,000 and all of
              you raised over $3,950, blowing past it by more than 30 percent.
              This number includes Giving Tuesday donations as well as the
              Friendraising donations.
            </p>
            <p>
              People ask me why we chose the name Monarch Housing Partners. The
              meaning is deeper than just my alma mater being ODU Monarchs. A
              monarch butterfly doesn’t begin with wings. It grows in stages,
              and each stage needs a safe place to happen. Without that place,
              the transformation never comes. I believe people are the same. A
              stable, affordable home is where families steady themselves,
              where children grow, and where parents build toward what’s next.
              That is what MonarchHP exists to provide: the foundation and the
              room for people to grow into who they’re meant to be. Your
              generosity helps us lay that foundation. It moves us closer to
              ensuring Maryland stays affordable for all.
            </p>
            <p>
              For an organization in its very first year, raising over $3,950
              is no small thing. It’s a vote of confidence that I don’t take
              lightly, and I’m deeply grateful to every one of you. Thank you to
              those who gave, shared our story, or simply came to learn more:
              you’re part of MonarchHP’s beginning, and I’ll never forget that.
            </p>
            <p>
              This is only the start. I’ll keep you updated as we grow, and I
              hope you’ll stay with us on the journey.
            </p>
            <p>With heartfelt gratitude,</p>
          </div>

          <div className="mt-6">
            <p
              className="text-3xl text-[#1D3557]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Roy Danniell
            </p>
            <p className="text-[#2F2F2F]/70 mt-1">
              Executive Director and Board President, Monarch Housing Partners,
              Inc
            </p>
          </div>
        </div>
      </section>

      {/* Give */}
      <section className="py-12 bg-[#FAFAF7]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center flex flex-col items-center">
          <h2
            className="text-4xl lg:text-5xl text-[#1D3557] leading-tight mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            There’s still time to give
          </h2>
          <p className="text-[#2F2F2F]/80 text-lg leading-relaxed mb-6">
            If you haven’t had the chance to give yet, there’s still time. Every
            gift made before December 31 helps us finish our first year strong,
            and all donations to Monarch Housing Partners are{" "}
            <strong className="text-[#1D3557]">tax-deductible</strong> to the
            extent allowed by law.
          </p>
          <a
            href={GIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1D3557] hover:bg-[#C8A96B] text-white font-semibold px-8 py-4 rounded-full transition-colors"
          >
            Give now
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <p className="text-[#2F2F2F]/60 text-sm mt-6">
            Monarch Housing Partners Inc · A 501(c)(3) Nonprofit Organization ·
            EIN 42-4119681
          </p>
        </div>
      </section>
    </>
  );
}
