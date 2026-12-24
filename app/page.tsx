import CopyrightYear from "./copyright-year";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-[#2a2a2a] bg-[#0a0a0a]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold tracking-tight">MG</span>
          <div className="hidden md:flex gap-8 text-sm text-[#a0a0a0]">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#results" className="hover:text-white transition-colors">Results</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <a href="https://dfymeetings.com/schedule" target="_blank" rel="noopener noreferrer" className="bg-[#3b82f6] hover:bg-[#60a5fa] text-white text-sm px-5 py-2 rounded-lg transition-colors font-medium">
            Book a Call
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full px-4 py-2 text-sm text-[#a0a0a0] mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Based in Chiang Mai 🇹🇭 · From the USA 🇺🇸
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
            I help B2B companies<br />
            <span className="text-[#3b82f6]">book more meetings</span>
          </h1>
          <p className="text-lg md:text-xl text-[#a0a0a0] max-w-2xl mx-auto mb-10 leading-relaxed">
            10+ years sending cold emails. Multi 7-figures in sales generated. Partner with Instantly, Smartlead & Clay.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://b2boutbound.io/" target="_blank" rel="noopener noreferrer" className="bg-[#3b82f6] hover:bg-[#60a5fa] text-white px-8 py-3.5 rounded-lg transition-colors font-medium text-lg">
              Learn B2B Outbound →
            </a>
            <a href="https://dfymeetings.com/schedule" target="_blank" rel="noopener noreferrer" className="border border-[#2a2a2a] hover:border-[#3b82f6] text-white px-8 py-3.5 rounded-lg transition-colors font-medium text-lg">
              Done-For-You Meetings
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 border-y border-[#2a2a2a]">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "10+", label: "Years Experience" },
            { value: "7-Fig+", label: "Sales Generated" },
            { value: "22K+", label: "Instagram Followers" },
            { value: "30-60", label: "Meetings/Month" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl md:text-4xl font-bold text-[#3b82f6]">{stat.value}</div>
              <div className="text-sm text-[#a0a0a0] mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">About Michael</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4 text-[#a0a0a0] leading-relaxed">
              <p>
                Michael Gardiner is a B2B outbound and cold email expert who has spent the last decade mastering the art of generating sales meetings through direct outreach.
              </p>
              <p>
                Originally from the United States, Michael now lives in Chiang Mai, Thailand, where he runs his consulting business and hosts GrowB2B Live — a mastermind event bringing together top minds in B2B sales and outbound marketing.
              </p>
              <p>
                He&apos;s generated multi 7-figures in sales through cold email and has built systems that consistently deliver 30-60 qualified sales meetings per month for his clients.
              </p>
            </div>
            <div className="space-y-4 text-[#a0a0a0] leading-relaxed">
              <p>
                As an official partner with leading outbound tools — <strong className="text-white">Instantly</strong>, <strong className="text-white">Smartlead</strong>, and <strong className="text-white">Clay</strong> — Michael is deeply embedded in the cold email ecosystem and stays at the cutting edge of what works.
              </p>
              <p>
                Through his brand <strong className="text-white">MG Social Marketing</strong>, he shares cold email strategies, templates, and frameworks with his growing community of 22K+ followers on Instagram and his audience on YouTube.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-6 bg-[#111111]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">What I Do</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "B2B Outbound Course",
                desc: "Learn how to book 30-60 sales meetings every month with proven cold email systems and strategies.",
                link: "https://b2boutbound.io/",
                cta: "Learn More",
                icon: "📧",
              },
              {
                title: "Done-For-You Meetings",
                desc: "We build and manage your entire cold email system so you can focus on closing deals, not prospecting.",
                link: "https://dfymeetings.com/schedule",
                cta: "Schedule Call",
                icon: "🤝",
              },
              {
                title: "1:1 Consulting",
                desc: "Get personalized guidance on your outbound strategy from someone who's generated 7+ figures through cold email.",
                link: "https://dfymeetings.com/consulting-call/",
                cta: "Book Session",
                icon: "💡",
              },
            ].map((service) => (
              <a
                key={service.title}
                href={service.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8 hover:border-[#3b82f6] transition-all duration-300"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-[#a0a0a0] text-sm leading-relaxed mb-6">{service.desc}</p>
                <span className="text-[#3b82f6] group-hover:text-[#60a5fa] text-sm font-medium transition-colors">
                  {service.cta} →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Results / Social Proof */}
      <section id="results" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Proven Results</h2>
          <p className="text-[#a0a0a0] mb-12 max-w-2xl mx-auto">
            From building cold email systems that generate millions in pipeline to hosting masterminds in Thailand — results speak louder than words.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "GrowB2B Live", desc: "Mastermind event in Chiang Mai bringing together top B2B sales leaders and outbound experts for high-level networking and strategy sessions." },
              { title: "Tool Partnerships", desc: "Official partner with industry-leading platforms Instantly, Smartlead, and Clay — trusted by thousands of sales teams worldwide." },
              { title: "Content Creator", desc: "Building a community of 22K+ on Instagram sharing actionable cold email strategies, templates, and real-world results." },
              { title: "Sales Systems", desc: "Built repeatable outbound systems that consistently deliver 30-60 qualified meetings per month for B2B companies across industries." },
            ].map((item) => (
              <div key={item.title} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8 text-left">
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-[#a0a0a0] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contact" className="py-20 px-6 bg-[#111111]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Let&apos;s Work Together</h2>
          <p className="text-[#a0a0a0] mb-10">
            Ready to scale your outbound? Whether you want to learn the system or have us run it for you — let&apos;s talk.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="https://dfymeetings.com/schedule" target="_blank" rel="noopener noreferrer" className="bg-[#3b82f6] hover:bg-[#60a5fa] text-white px-8 py-3.5 rounded-lg transition-colors font-medium">
              Schedule a Call →
            </a>
            <a href="mailto:mgsocialmarketing@gmail.com" className="border border-[#2a2a2a] hover:border-[#3b82f6] text-white px-8 py-3.5 rounded-lg transition-colors font-medium">
              Email Me
            </a>
          </div>
          <div className="flex justify-center gap-6">
            {[
              { label: "Instagram", href: "https://www.instagram.com/michaelrgardiner/" },
              { label: "YouTube", href: "https://www.youtube.com/channel/UC-h4Ez-D6iKOk29o0SqsrnA/featured" },
              { label: "Linktree", href: "https://linktr.ee/michaelrgardiner" },
            ].map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="text-[#a0a0a0] hover:text-white text-sm transition-colors">
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-[#2a2a2a] text-center text-sm text-[#a0a0a0]">
        © <CopyrightYear /> Michael Gardiner. All rights reserved.
      </footer>
    </main>
  );
}
