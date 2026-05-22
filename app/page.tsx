export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <div className="inline-block bg-[#58a6ff22] text-[#58a6ff] text-sm font-semibold px-4 py-1 rounded-full mb-6 border border-[#58a6ff44]">
          Touch Grass. Earn Rewards.
        </div>
        <h1 className="text-5xl font-extrabold text-white leading-tight mb-6">
          Stop Doomscrolling.<br />
          <span className="text-[#58a6ff]">Go Outside.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-10">
          GrassTracker detects when you&apos;re indoors and blocks social media automatically.
          Step outside to unlock your apps and earn streaks, points, and achievements.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-10 py-4 rounded-xl transition-colors"
        >
          Start for $4.99/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Works on iOS &amp; Android.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {["📍 GPS Indoor Detection","🚫 Auto Social Media Block","🌿 Grass-Touching Streaks","🏆 Achievements & Points","👨‍👩‍👧 Family Mode"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#c9d1d9] text-sm px-4 py-2 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff55] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$4.99</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Block all major social apps indoors",
              "Unlimited streak tracking",
              "Full achievements library",
              "Family sharing (up to 5 members)",
              "Detailed outdoor activity reports",
              "Priority support",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-xl transition-colors text-center"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does indoor/outdoor detection work?",
              a: "GrassTracker uses your phone&apos;s GPS and motion sensors to determine if you&apos;re inside a building. When indoors, social media apps are blocked at the network level. Step outside and they unlock instantly.",
            },
            {
              q: "Which social media apps are blocked?",
              a: "All major platforms including Instagram, TikTok, Twitter/X, Facebook, Reddit, YouTube Shorts, and Snapchat. You can customize the block list in settings.",
            },
            {
              q: "Can I override the block in an emergency?",
              a: "Yes. You can request a 15-minute override once per day. Frequent overrides reduce your streak score, keeping you accountable without locking you out completely.",
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: a }} />
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs pb-8">
        &copy; {new Date().getFullYear()} GrassTracker. All rights reserved.
      </footer>
    </main>
  );
}
