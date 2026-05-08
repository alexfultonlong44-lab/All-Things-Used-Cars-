import React from "react";

export default function AllThingsUsedCarsPlusWebsite() {
  const clubhouseLink = "https://www.clubhouse.com/";
  const sponsorEmail = "mailto:alex@revdojo.com";

  const topics = [
    "Used car performance",
    "Inventory turn",
    "Private party acquisition",
    "Service to sales",
    "Leadership & execution",
    "Vendor partnerships",
    "BDC & follow-up process",
    "Whole-store operations",
  ];

  const stats = [
    { label: "Episodes", value: "234+" },
    { label: "Community Members", value: "7,000+" },
    { label: "Live Listeners Weekly", value: "600+" },
  ];

  const guests = [
    "David Long",
    "John Ellis",
    "Jasen Rice",
    "Brian Kramer",
    "Velko Tuhchiev",
    "Tommy Gibbs",
    "Diego Vargas",
    "Frank Knox",
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-50 border-b border-yellow-500/20 bg-black/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-yellow-400 bg-black shadow-lg shadow-yellow-400/20">
              <div className="absolute inset-1 rounded-xl border border-red-500/60"></div>
              <span className="relative text-3xl font-black text-yellow-400">+</span>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-red-500">ALL THINGS</p>
              <h1 className="text-2xl font-black italic tracking-tight text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.35)]">
                Used Cars+
              </h1>
            </div>
          </div>
          <nav className="hidden items-center gap-7 text-sm text-zinc-300 md:flex">
            <a href="#show" className="hover:text-white">The Show</a>
            <a href="#after-the-mic" className="hover:text-white">After the Mic</a>
            <a href="#sponsors" className="hover:text-white">Sponsors</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
          <a href={clubhouseLink} className="rounded-full bg-yellow-400 px-5 py-2 text-sm font-bold text-white hover:bg-yellow-300">
            Join Live
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.32),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_35%)]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-400/20 px-4 py-2 text-sm font-semibold text-yellow-300">
                Fridays at 6 AM Pacific / 9 AM Eastern
              </div>
              <h1 className="text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
                The Room Where Operators Talk Real Dealership Execution.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">
                All Things Used Cars+ is the weekly live conversation for dealers, operators, vendors, and leaders who want to sharpen inventory, process, leadership, and whole-store performance.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={clubhouseLink} className="rounded-full bg-yellow-400 px-7 py-3 text-center font-bold text-white hover:bg-yellow-300">
                  Join This Week’s Room →
                </a>
                <a href="#sponsors" className="rounded-full border border-white/20 bg-zinc-800 px-7 py-3 text-center font-bold text-white hover:bg-zinc-900">
                  Become a Sponsor
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-yellow-500/20 bg-zinc-900 shadow-2xl shadow-black/30 backdrop-blur-xl">
              <div className="border-b border-yellow-500/20 bg-zinc-900 p-6">
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-yellow-400">Live on Clubhouse</p>
                <h2 className="mt-3 text-3xl font-black text-white">All Things Used Cars+</h2>
                <p className="mt-3 text-zinc-300">Hosted by David Long and joined weekly by some of the sharpest voices in automotive.</p>
              </div>
              <div className="grid grid-cols-3 divide-x divide-white/10">
                {stats.map((stat) => (
                  <div key={stat.label} className="p-5 text-center">
                    <p className="text-3xl font-black text-white">{stat.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-wide text-zinc-400">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="bg-black/70 p-6">
                <p className="font-bold text-yellow-300">▶ This is where the industry shows up.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="show" className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="font-bold uppercase tracking-[0.25em] text-yellow-400">The Show</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">Not just used cars anymore. Whole-store conversations that matter.</h2>
              <p className="mt-5 text-lg leading-8 text-zinc-300">
                ATUC+ started with used cars, but the conversations have grown into the full dealership: inventory, people, vendors, technology, leadership, process, and execution.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {topics.map((topic) => (
                <div key={topic} className="rounded-3xl border border-yellow-500/20 bg-zinc-900 p-5 font-semibold text-zinc-100">
                  ✦ {topic}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-zinc-900 py-20 text-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-8 md:grid-cols-3">
              {[
                ["Live Conversations", "Real operators sharing what is working right now across the dealership."],
                ["Community First", "A growing group of dealers, vendors, leaders, and industry voices."],
                ["Actionable Takeaways", "Every Friday is built around ideas dealers can take back to the store."],
              ].map(([title, text]) => (
                <div key={title} className="rounded-[2rem] border border-zinc-200 bg-zinc-900 p-7">
                  <div className="text-3xl">●</div>
                  <h3 className="mt-5 text-2xl font-black">{title}</h3>
                  <p className="mt-3 leading-7 text-zinc-300">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="after-the-mic" className="relative overflow-hidden px-6 py-20">
          <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-orange-400/20 bg-gradient-to-br from-yellow-400 via-yellow-300 to-red-500 p-8 text-white shadow-2xl shadow-red-300/30 md:p-12">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_0.8fr]">
              <div>
                <p className="font-black uppercase tracking-[0.25em]">New Segment</p>
                <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">After the Mic</h2>
                <p className="mt-5 max-w-2xl text-lg font-medium leading-8">
                  A quick 15-minute breakdown after the room ends. We sit down with a guest from the show, unpack the biggest moments, and turn the conversation into clear takeaways dealers can use.
                </p>
              </div>
              <div className="rounded-[2rem] border border-yellow-500/20 bg-black p-7 text-white">
                <h3 className="text-2xl font-black">Right after the room ends.</h3>
                <p className="mt-3 text-zinc-300">Short, sharp, and built for social clips, LinkedIn recaps, and deeper engagement with the ATUC+ community.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center">
            <p className="font-bold uppercase tracking-[0.25em] text-yellow-400">The Panel</p>
            <h2 className="mt-4 text-4xl font-black md:text-5xl">Voices from across automotive.</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {guests.map((guest) => (
              <div key={guest} className="rounded-3xl border border-yellow-500/20 bg-zinc-900 p-5 text-center font-bold text-zinc-100">
                {guest}
              </div>
            ))}
          </div>
        </section>

        <section id="sponsors" className="bg-zinc-900 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="font-bold uppercase tracking-[0.25em] text-yellow-400">Sponsors</p>
                <h2 className="mt-4 text-4xl font-black md:text-5xl">Put your brand in front of the room every Friday.</h2>
                <p className="mt-5 text-lg leading-8 text-zinc-300">
                  Sponsor placements are built for brands that want visibility with operators, decision-makers, and dealers who actually show up and engage.
                </p>
                <a href={sponsorEmail} className="mt-8 inline-block rounded-full bg-yellow-400 px-7 py-3 font-bold text-white hover:bg-yellow-300">
                  Ask About Sponsorship
                </a>
              </div>
              <div className="grid gap-5">
                <div className="rounded-[2rem] border border-yellow-400/40 bg-yellow-400/20 p-7">
                  <h3 className="text-2xl font-black text-white">Platinum Sponsor</h3>
                  <p className="mt-3 text-zinc-300">Premium weekly visibility, show mentions, artwork logo placement, social media spotlight, and pinned link opportunity.</p>
                </div>
                <div className="rounded-[2rem] border border-yellow-500/20 bg-zinc-900 p-7">
                  <h3 className="text-2xl font-black text-white">Silver Sponsor</h3>
                  <p className="mt-3 text-zinc-300">Logo placement on weekly artwork and a beginning-of-show sponsor mention every Friday.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-bold uppercase tracking-[0.25em] text-yellow-400">Join the Conversation</p>
            <h2 className="mt-4 text-4xl font-black md:text-6xl">Ready to be part of All Things Used Cars+?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
              Join live every Friday, follow the content, sponsor the room, or connect with the ATUC+ team.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={clubhouseLink} className="rounded-full bg-yellow-400 px-7 py-3 font-bold text-white hover:bg-yellow-300">
                Clubhouse Room
              </a>
              <a href={sponsorEmail} className="rounded-full border border-white/20 bg-zinc-800 px-7 py-3 font-bold text-white hover:bg-zinc-900">
                Contact ATUC+
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-yellow-500/20 px-6 py-8 text-center text-sm text-zinc-500">
        © 2026 All Things Used Cars+. Built for dealers, operators, and the people moving automotive forward.
      </footer>
    </div>
  );
}
