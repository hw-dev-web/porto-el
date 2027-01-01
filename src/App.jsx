import { useEffect, useState } from 'react'

const Arrow = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const MenuIcon = ({ open }) => (
  <span className="relative block h-4 w-5">
    <span className={`absolute left-0 h-px w-5 bg-current transition-transform ${open ? 'top-[7px] rotate-45' : 'top-[3px]'}`} />
    <span className={`absolute left-0 top-[11px] h-px w-5 bg-current transition-transform ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
  </span>
)

const projects = [
  { number: '01', title: 'Sora Living', category: 'Brand strategy · Digital', year: '2025', className: 'project-sora' },
  { number: '02', title: 'Forma Health', category: 'Product · Identity', year: '2025', className: 'project-forma' },
  { number: '03', title: 'Noma Objects', category: 'E-commerce · Art direction', year: '2024', className: 'project-noma' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    const revealElements = document.querySelectorAll('main > section:not(#work), #work .project-card')

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' })

    revealElements.forEach((element) => {
      element.classList.add('scroll-reveal')
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="overflow-hidden">
      <header className="fixed inset-x-0 top-0 z-50 px-5 py-4 md:px-8">
        <nav className="navbar-glass mx-auto flex max-w-[1400px] items-center justify-between rounded-full px-5 py-3" aria-label="Navigasi utama">
          <a href="#top" className="text-[15px] font-bold tracking-tight" aria-label="EL Studio - kembali ke atas">EL<span className="text-[#ef5b36]">®</span></a>
          <div className="hidden items-center gap-8 text-sm md:flex">
            <a className="nav-link" href="#work">Karya</a>
            <a className="nav-link" href="#services">Layanan</a>
            <a className="nav-link" href="#about">Tentang</a>
          </div>
          <a href="#contact" className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#171717] px-5 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 md:flex"><span>Mulai proyek</span><Arrow size={16} /></a>
          <button type="button" className="grid h-9 w-9 place-items-center md:hidden" aria-expanded={menuOpen} aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'} onClick={() => setMenuOpen((value) => !value)}>
            <MenuIcon open={menuOpen} />
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col bg-[#171717] px-6 pb-8 pt-28 text-white md:hidden">
          <a onClick={closeMenu} className="border-b border-white/15 py-5 text-4xl" href="#work">Karya</a>
          <a onClick={closeMenu} className="border-b border-white/15 py-5 text-4xl" href="#services">Layanan</a>
          <a onClick={closeMenu} className="border-b border-white/15 py-5 text-4xl" href="#about">Tentang</a>
          <a onClick={closeMenu} className="mt-auto flex items-center justify-between rounded-full bg-[#ef5b36] px-6 py-4" href="#contact">Mulai proyek <Arrow /></a>
        </div>
      )}

      <section id="top" className="relative min-h-[760px] bg-[#f3f0e8] px-5 pb-10 pt-32 md:min-h-[820px] md:px-8 md:pt-36">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid items-end gap-10 lg:grid-cols-[1.25fr_.75fr]">
            <h1 className="max-w-[900px] text-[clamp(4.3rem,10vw,9.7rem)] leading-[0.82] font-medium tracking-[-0.075em]">
              Ideas made
              <span className="block pl-[12%] font-serif italic font-normal">visible.</span>
            </h1>
            <div className="pb-2 lg:pb-5">
              <p className="max-w-sm text-lg leading-7 text-[#57534d] md:text-xl">Kami membangun identitas, pengalaman digital, dan strategi untuk brand yang ingin tumbuh dengan relevan.</p>
              <a href="#work" className="mt-7 inline-flex items-center gap-3 border-b border-black pb-1 text-sm font-semibold">Lihat karya <Arrow size={17} /></a>
            </div>
          </div>

          <div className="relative mt-12 h-[310px] md:h-[430px]">
            <div className="absolute inset-x-0 bottom-0 h-[82%] overflow-hidden rounded-[2px] bg-[#c9c0aa]">
              <div className="hero-grid absolute inset-0" />
              <div className="absolute left-[9%] top-[16%] h-[68%] w-[26%] rotate-[-7deg] rounded-t-[999px] bg-[#ef5b36] shadow-2xl" />
              <div className="absolute left-[28%] top-[8%] h-[74%] w-[35%] rotate-[4deg] bg-[#202020] shadow-2xl">
                <div className="absolute inset-[12%] rounded-full border border-[#f3f0e8]/70" />
                <div className="absolute left-1/2 top-1/2 h-[52%] w-px -translate-x-1/2 -translate-y-1/2 bg-[#f3f0e8]/70" />
                <div className="absolute left-1/2 top-1/2 h-px w-[52%] -translate-x-1/2 -translate-y-1/2 bg-[#f3f0e8]/70" />
              </div>
              <div className="absolute right-[8%] top-[19%] h-[58%] w-[20%] rotate-[11deg] rounded-full bg-[#f7f4ec] shadow-2xl" />
              <div className="absolute bottom-5 right-5 text-right text-xs uppercase tracking-[0.18em] text-white/80">Independent studio<br />Jakarta / 2026</div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-[#171717] px-5 py-20 text-[#f7f4ec] md:px-8 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <p className="mb-12 text-sm uppercase tracking-[0.16em] text-[#ef5b36]">Tentang kami</p>
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
            <h2 className="max-w-[700px] text-4xl leading-[1.05] tracking-[-0.04em] md:text-6xl">Kami percaya karya terbaik lahir dari <span className="font-serif italic text-[#ef5b36]">berpikir tajam</span> dan rasa yang jeli.</h2>
            <div className="flex flex-col justify-end lg:pl-20">
              <p className="max-w-md text-lg leading-8 text-white/65">EL Studio adalah tim lintas disiplin untuk startup, organisasi, dan pemilik bisnis yang membutuhkan lebih dari sekadar tampilan yang bagus.</p>
              <div className="mt-10 grid grid-cols-3 border-t border-white/20 pt-6">
                <div><strong className="block text-3xl md:text-5xl">42</strong><span className="mt-2 block text-xs text-white/50">Proyek</span></div>
                <div><strong className="block text-3xl md:text-5xl">11</strong><span className="mt-2 block text-xs text-white/50">Penghargaan</span></div>
                <div><strong className="block text-3xl md:text-5xl">8th</strong><span className="mt-2 block text-xs text-white/50">Tahun berdiri</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#f7f4ec] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex items-end justify-between border-b border-black/15 pb-5">
            <p className="text-sm uppercase tracking-[0.16em]">Yang kami lakukan</p>
            <span className="text-sm text-black/45">03 layanan</span>
          </div>
          <div className="divide-y divide-black/15">
            {[
              ['01', 'Brand Strategy', 'Posisi · Voice · Identitas'],
              ['02', 'Digital Experience', 'Website · Product · Sistem'],
              ['03', 'Creative Direction', 'Campaign · Konten · Editorial'],
            ].map(([number, title, detail]) => (
              <div key={number} className="service-row group grid items-center gap-4 py-7 md:grid-cols-[80px_1fr_auto] md:py-9">
                <span className="text-xs text-black/40">{number}</span>
                <h3 className="text-3xl tracking-[-0.035em] md:text-6xl">{title}</h3>
                <div className="flex items-center gap-5">
                  <span className="hidden text-sm text-black/55 sm:block">{detail}</span>
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-black/20 transition-colors group-hover:bg-[#ef5b36] group-hover:text-white"><Arrow /></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="bg-[#dfe8e1] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-12 flex items-end justify-between">
            <div><p className="mb-4 text-sm uppercase tracking-[0.16em] text-[#ef5b36]">Karya pilihan</p><h2 className="text-5xl tracking-[-0.055em] md:text-8xl">Selected work</h2></div>
            <a href="#contact" className="mb-2 hidden items-center gap-2 border-b border-black pb-1 text-sm md:flex">Semua proyek <Arrow size={17} /></a>
          </div>
          <div className="grid gap-x-5 gap-y-12 md:grid-cols-2">
            {projects.map((project, index) => (
              <article key={project.title} className={`project-card ${index === 1 ? 'md:mt-24' : ''}`}>
                <div className={`project-cover ${project.className}`}>
                  <div className="project-art">
                    {project.className === 'project-sora' && <><div className="sora-window"><span>SORA</span><small>Space for slow living</small></div><div className="sora-disc" /></>}
                    {project.className === 'project-forma' && <><div className="forma-phone"><div className="forma-notch" /><div className="forma-line" /><div className="forma-line short" /></div><div className="forma-mark">F</div></>}
                    {project.className === 'project-noma' && <><div className="noma-vase"><div /></div><div className="noma-copy">NOMA<br /><small>OBJECTS / 2024</small></div></>}
                  </div>
                </div>
                <div className="mt-4 flex items-start justify-between border-t border-black/20 pt-4">
                  <div><p className="text-xs text-black/45">{project.number}</p><h3 className="mt-2 text-2xl tracking-tight md:text-3xl">{project.title}</h3></div>
                  <div className="text-right"><p className="text-sm">{project.category}</p><p className="mt-1 text-xs text-black/45">{project.year}</p></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#ef5b36] px-5 py-20 text-[#171717] md:px-8 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <blockquote className="max-w-[1100px] text-4xl leading-[1.05] tracking-[-0.045em] md:text-7xl">“EL membantu kami menemukan sisi paling jujur dari brand—lalu mengubahnya menjadi pengalaman yang terasa <span className="font-serif italic">hidup.</span>”</blockquote>
          <div className="mt-10 flex items-center gap-4 border-t border-black/20 pt-5">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-[#171717] text-sm text-white">AK</div>
            <div><p className="font-semibold">Anindya Kusuma</p><p className="text-sm text-black/60">Founder, Sora Living</p></div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ec] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <p className="mb-12 text-sm uppercase tracking-[0.16em]">Cara kami bekerja</p>
          <div className="grid gap-px overflow-hidden border border-black/15 bg-black/15 md:grid-cols-3">
            {[
              ['01', 'Temukan', 'Kami menggali konteks, tujuan, dan apa yang benar-benar penting bagi audiens.'],
              ['02', 'Bentuk', 'Strategi dan arah visual dipadukan menjadi satu sistem yang jelas dan khas.'],
              ['03', 'Hidupkan', 'Kami rancang, uji, dan sempurnakan sampai pengalaman siap menghadapi dunia nyata.'],
            ].map(([number, title, copy]) => (
              <div key={number} className="min-h-[280px] bg-[#f7f4ec] p-7 md:p-9">
                <span className="text-sm text-black/40">{number}</span>
                <h3 className="mt-16 text-3xl tracking-tight">{title}</h3>
                <p className="mt-4 max-w-xs leading-7 text-black/55">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#171717] px-5 pb-8 pt-20 text-[#f7f4ec] md:px-8 md:pt-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-12 border-b border-white/15 pb-16 lg:grid-cols-[1fr_auto] lg:items-end">
            <div><p className="mb-5 text-sm uppercase tracking-[0.16em] text-[#ef5b36]">Mulai percakapan</p><h2 className="max-w-[900px] text-[clamp(3.5rem,8vw,8rem)] leading-[0.88] tracking-[-0.07em]">Ada sesuatu yang ingin <span className="block font-serif italic text-[#ef5b36]">dibangun?</span></h2></div>
            <a href="mailto:hello@el.studio" className="grid h-32 w-32 place-items-center rounded-full bg-[#ef5b36] text-center text-sm font-semibold text-[#171717] transition-transform hover:rotate-6 md:h-40 md:w-40">Sampaikan ide</a>
          </div>
          <footer className="flex flex-col gap-6 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 EL Studio</p>
            <div className="flex gap-6"><a className="hover:text-white" href="#top">Instagram</a><a className="hover:text-white" href="#top">LinkedIn</a><a className="hover:text-white" href="#top">Behance</a></div>
            <a className="hover:text-white" href="#top">Kembali ke atas ↑</a>
          </footer>
        </div>
      </section>
    </main>
  )
}

export default App
