export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Fintech for Founders
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight mb-6">
          Know exactly when your{" "}
          <span className="text-[#58a6ff]">runway ends</span>
        </h1>
        <p className="text-lg sm:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Connect your bank and Stripe in minutes. Get a live heatmap of your cash runway, instant burn rate alerts, and scenario planning — so you never run out of money by surprise.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Free Trial — $39/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        {/* Heatmap mockup */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-6 max-w-2xl mx-auto">
          <p className="text-xs text-[#8b949e] uppercase tracking-widest mb-4 text-left">Runway Heatmap — Next 12 Months</p>
          <div className="grid grid-cols-12 gap-1">
            {["#2ea043","#2ea043","#56d364","#56d364","#e3b341","#e3b341","#f85149","#f85149","#f85149","#6e7681","#6e7681","#6e7681"].map((color, i) => (
              <div key={i} className="rounded h-10" style={{backgroundColor: color, opacity: i > 8 ? 0.3 : 1}} />
            ))}
          </div>
          <div className="flex justify-between text-xs text-[#8b949e] mt-2">
            <span>Jan</span><span>Apr</span><span>Jul</span><span>Oct</span><span>Dec</span>
          </div>
          <div className="mt-4 flex gap-4 text-xs">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-[#56d364] inline-block"></span>Healthy</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-[#e3b341] inline-block"></span>Warning</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-[#f85149] inline-block"></span>Critical</span>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Founder Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$39<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-6">14-day free trial, cancel anytime</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Live runway heatmap (12-month view)",
              "Plaid + Stripe Connect integration",
              "Burn rate alerts via email & Slack",
              "Scenario planning (best/worst/base)",
              "Unlimited team members",
              "CSV export & investor reports"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#2ea043] font-bold mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does it connect to my bank?</h3>
            <p className="text-[#8b949e] text-sm">We use Plaid, the industry-standard bank connection API trusted by thousands of fintechs. Your credentials are never stored — Plaid handles authentication securely.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What does the heatmap show?</h3>
            <p className="text-[#8b949e] text-sm">It visualizes your projected cash balance month-by-month for the next 12 months, color-coded green (healthy), yellow (warning), and red (critical) based on your current burn rate and scenarios.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Cancel with one click from your dashboard. You keep access until the end of your billing period with no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Runway Heatmap. Built for founders who ship.
      </footer>
    </main>
  );
}
