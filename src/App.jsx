import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Menu,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Globe,
  X,
} from 'lucide-react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Projects', href: 'https://www.subhhomes.com/type/projects/' },
  { label: 'Properties', href: '#properties' },
  { label: 'Services', href: 'https://subhhomes.com/services/' },
  { label: 'NRI Corner', href: 'https://subhhomes.com/nri-corner/' },
  { label: 'Blog', href: 'https://subhhomes.com/blog/' },
  { label: 'Contact', href: '#contact' },
]

const stats = [
  { label: 'Happy Families', value: '500+' },
  { label: 'Years Experience', value: '10+' },
  { label: 'Prime Bangalore Locations', value: '18' },
  { label: 'Consultation Support', value: '24/7' },
]

const properties = [
  {
    name: 'Aurora Crest Villas',
    location: 'Whitefield, Bangalore',
    price: 'From INR 3.2 Cr',
    image:
      'https://images.unsplash.com/photo-1613977257361-dc47f99ebf7e?auto=format&fit=crop&w=1400&q=80',
    tags: ['4 BHK', 'Private Garden', 'Gated'],
  },
  {
    name: 'The Skyline Residences',
    location: 'Hebbal, Bangalore',
    price: 'From INR 2.4 Cr',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
    tags: ['Sky Deck', 'Concierge', 'City View'],
  },
  {
    name: 'Velvet Court Apartments',
    location: 'Sarjapur Road, Bangalore',
    price: 'From INR 1.85 Cr',
    image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=80',
    tags: ['3 BHK', 'Clubhouse', 'Family Friendly'],
  },
  {
    name: 'Northline Signature',
    location: 'Yelahanka, Bangalore',
    price: 'From INR 2.95 Cr',
    image:
      'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&w=1400&q=80',
    tags: ['Penthouse', 'Lounge', 'Lake Proximity'],
  },
]

const whyChooseUs = [
  {
    title: 'Verified Properties',
    desc: 'Every home is legally verified and quality screened before we recommend it.',
    icon: ShieldCheck,
  },
  {
    title: 'Luxury Living Experience',
    desc: 'Architectural curation focused on timeless aesthetics and modern comfort.',
    icon: Sparkles,
  },
  {
    title: 'Personalized Consultation',
    desc: 'Dedicated advisors align your lifestyle, location, and investment goals.',
    icon: CalendarDays,
  },
  {
    title: 'Prime Locations',
    desc: 'Handpicked addresses in Bangalore with excellent connectivity and growth.',
    icon: MapPin,
  },
]

const testimonials = [
  {
    name: 'Rohan Mehta',
    role: 'Entrepreneur',
    quote:
      'Subh Homes understood exactly what we wanted - calm design, strong location, and long-term value.',
    avatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=320&q=80',
  },
  {
    name: 'Ananya Rao',
    role: 'Product Director',
    quote:
      'The consultation felt deeply personal. Every shortlist was elegant, relevant, and genuinely premium.',
    avatar:
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=320&q=80',
  },
  {
    name: 'Karan Bhatia',
    role: 'Finance Consultant',
    quote:
      'From first call to possession planning, the process was smooth, transparent, and beautifully managed.',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=320&q=80',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0 },
}

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const heroRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextTestimonial = () =>
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
  const prevTestimonial = () =>
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const heroParallaxY = useTransform(scrollYProgress, [0, 1], [0, -34])
  const heroParallaxScale = useTransform(scrollYProgress, [0, 1], [1, 1.03])

  return (
    <div className="bg-[#FAFAF8] text-[#111111]">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -left-20 top-28 h-60 w-60 rounded-full bg-[#ECE8E1]/70 blur-3xl"
          animate={{ y: [0, 22, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-8 top-1/3 h-72 w-72 rounded-full bg-[#C8A96B]/15 blur-3xl"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'border-b border-[#111111]/5 bg-white/75 shadow-[0_12px_40px_rgba(17,17,17,0.06)] backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex h-20 w-[92%] max-w-7xl items-center justify-between">
          <a href="#" className="font-heading text-2xl tracking-wide">
            Subh Homes
          </a>
          <div className="hidden items-center gap-9 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                className="text-sm text-[#666666] transition hover:text-[#111111]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <a
              href="https://www.subhhomes.com/buyer/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#111111]/12 bg-white/70 px-4 py-2.5 text-xs font-medium transition hover:-translate-y-0.5"
            >
              Buyer
            </a>
            <a
              href="https://www.subhhomes.com/seller/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#111111]/12 bg-white/70 px-4 py-2.5 text-xs font-medium transition hover:-translate-y-0.5"
            >
              Seller
            </a>
            <a
              href="#contact"
              className="rounded-full border border-[#111111]/15 bg-white/70 px-6 py-2.5 text-sm font-medium transition hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(17,17,17,0.08)]"
            >
              Book Consultation
            </a>
          </div>
          <button className="rounded-full p-2 md:hidden" onClick={() => setMenuOpen((prev) => !prev)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mb-4 w-[92%] rounded-3xl border border-[#111111]/10 bg-white/90 p-5 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="text-[#666666]"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-1 grid grid-cols-2 gap-2">
                <a
                  href="https://www.subhhomes.com/buyer/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#111111]/15 bg-white px-4 py-2.5 text-center text-sm font-medium"
                >
                  Buyer
                </a>
                <a
                  href="https://www.subhhomes.com/seller/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#111111]/15 bg-white px-4 py-2.5 text-center text-sm font-medium"
                >
                  Seller
                </a>
              </div>
              <a
                href="#contact"
                className="mt-1 rounded-full border border-[#111111]/15 bg-white px-4 py-2.5 text-sm font-medium"
              >
                Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </header>

      <main>
        <section
          id="home"
          ref={heroRef}
          className="relative mx-auto w-[92%] max-w-7xl overflow-hidden pt-36 md:pt-40 scroll-mt-28"
        >
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]"
          >
            <motion.div variants={fadeUp} transition={{ duration: 0.7 }} className="space-y-8">
              <p className="w-fit rounded-full border border-[#111111]/10 bg-white/70 px-4 py-2 text-xs tracking-[0.18em] text-[#666666]">
                BESPOKE REAL ESTATE
              </p>
              <h1 className="font-heading text-5xl leading-[1.02] tracking-tight text-[#111111] md:text-7xl">
                Luxury Living
                <br />
                Redefined
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-[#666666]">
                Curated premium villas and apartments crafted for modern lifestyles in Bangalore.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#properties"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-sm text-white transition hover:-translate-y-0.5 hover:bg-black"
                >
                  Explore Properties
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-[#111111]/20 bg-white px-7 py-3.5 text-sm transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(17,17,17,0.08)]"
                >
                  Schedule Visit
                </a>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
              <motion.div
                style={{ y: heroParallaxY, scale: heroParallaxScale }}
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="group relative overflow-hidden rounded-[2rem] shadow-[0_40px_80px_rgba(17,17,17,0.12)]"
              >
                <img
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1300&q=80"
                  alt="Luxury property facade"
                  className="h-[420px] w-full object-cover transition duration-700 md:h-[540px] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-white/12 p-4 text-white backdrop-blur-md">
                  <p className="font-heading text-xl">Signature Villa Collection</p>
                  <p className="mt-1 text-sm text-white/85">Private decks, sky lounges, and sculpted interiors</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        <section className="mx-auto w-[92%] max-w-7xl py-20">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-xs tracking-[0.18em] text-[#666666]">TRUST BAR</p>
            <h2 className="mt-3 font-heading text-4xl leading-tight md:text-5xl">Proof, not promises</h2>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {stats.map((item) => (
              <motion.article
                key={item.label}
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="rounded-2xl border border-[#111111]/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(17,17,17,0.08)]"
              >
                <p className="font-heading text-3xl text-[#111111]">{item.value}</p>
                <p className="mt-2 text-sm text-[#666666]">{item.label}</p>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section id="properties" className="mx-auto w-[92%] max-w-7xl py-14 scroll-mt-28">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-xs tracking-[0.18em] text-[#666666]">FEATURED PROPERTIES</p>
            <h2 className="mt-3 font-heading text-4xl leading-tight md:text-5xl">Curated for elevated lifestyles</h2>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-12 grid gap-8 md:grid-cols-2"
          >
            {properties.map((property) => (
              <motion.article
                key={property.name}
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="group overflow-hidden rounded-[1.75rem] border border-[#111111]/8 bg-white shadow-[0_20px_50px_rgba(17,17,17,0.06)] transition hover:-translate-y-1"
              >
                <div className="overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.name}
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-4 p-6">
                  <div>
                    <h3 className="font-heading text-2xl">{property.name}</h3>
                    <p className="mt-1 text-sm text-[#666666]">{property.location}</p>
                  </div>
                  <p className="text-lg font-medium text-[#C8A96B]">{property.price}</p>
                  <div className="flex flex-wrap gap-2">
                    {property.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-[#F2F2EE] px-3 py-1 text-xs text-[#666666]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section className="mx-auto w-[92%] max-w-7xl py-16">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-8 lg:grid-cols-[1fr_1.1fr]"
          >
            <motion.div variants={fadeUp} className="space-y-6">
              <p className="text-xs tracking-[0.18em] text-[#666666]">WHY CHOOSE SUBH HOMES</p>
              <h2 className="font-heading text-4xl leading-tight md:text-5xl">A refined journey to your ideal home</h2>
              <p className="text-lg leading-relaxed text-[#666666]">
                We blend design intelligence, market insight, and concierge-level service to make every decision effortless.
              </p>
            </motion.div>
            <motion.div variants={stagger} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
              {whyChooseUs.map((item, idx) => {
                const Icon = item.icon
                const asymClass =
                  idx === 0
                    ? 'lg:col-span-7 lg:min-h-[180px]'
                    : idx === 1
                      ? 'lg:col-span-5 lg:min-h-[180px] lg:-translate-y-1'
                      : idx === 2
                        ? 'lg:col-span-5 lg:min-h-[220px] lg:translate-y-1'
                        : 'lg:col-span-7 lg:min-h-[220px]'
                return (
                  <motion.article
                    key={item.title}
                    variants={fadeUp}
                    className={`rounded-3xl border border-white/40 bg-white/65 p-6 shadow-[0_20px_45px_rgba(17,17,17,0.06)] backdrop-blur-xl ${asymClass}`}
                  >
                    <span className="mb-5 inline-flex rounded-xl bg-[#C8A96B]/15 p-2.5 text-[#9B7A3E]">
                      <Icon size={18} />
                    </span>
                    <h3 className="font-heading text-2xl">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#666666]">{item.desc}</p>
                  </motion.article>
                )
              })}
            </motion.div>
          </motion.div>
        </section>

        <section id="about" className="mx-auto w-[92%] max-w-7xl py-16 scroll-mt-28">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="grid items-center gap-10 rounded-[2rem] bg-white p-7 shadow-[0_24px_60px_rgba(17,17,17,0.08)] md:p-10 lg:grid-cols-[1fr_1.15fr]"
          >
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3">
              <img
                src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=80"
                alt="Refined architecture exterior"
                className="h-full min-h-56 rounded-2xl object-cover"
              />
              <div className="space-y-3">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?auto=format&fit=crop&w=700&q=80"
                  alt="Luxury living room interior"
                  className="h-32 w-full rounded-2xl object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=700&q=80"
                  alt="Elegant modern dining space"
                  className="h-32 w-full rounded-2xl object-cover"
                />
              </div>
            </motion.div>
            <motion.div variants={fadeUp}>
              <p className="text-xs tracking-[0.18em] text-[#666666]">ABOUT SUBH HOMES</p>
              <h2 className="mt-3 font-heading text-4xl leading-tight md:text-5xl">Designed around your next chapter</h2>
              <p className="mt-6 text-base leading-relaxed text-[#666666]">
                Subh Homes was created to make premium home buying feel thoughtful, emotional, and trustworthy.
                Our team curates residences that reflect your ambitions while keeping comfort and value at the core.
              </p>
              <div className="mt-6 space-y-3">
                {['Transparent advisory process', 'Location-first curation', 'End-to-end home acquisition support'].map((point) => (
                  <div key={point} className="flex items-center gap-2.5 text-sm text-[#555555]">
                    <CheckCircle2 size={17} className="text-[#C8A96B]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>

        <section className="mx-auto w-[92%] max-w-7xl py-16">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <p className="text-xs tracking-[0.18em] text-[#666666]">TESTIMONIALS</p>
            <h2 className="mt-3 font-heading text-4xl md:text-5xl">What our clients say</h2>
          </motion.div>
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.35 }}
                className="mt-10 rounded-[2rem] border border-[#111111]/8 bg-white p-8 shadow-[0_25px_60px_rgba(17,17,17,0.08)] md:p-10"
              >
                <p className="max-w-3xl font-heading text-3xl leading-[1.35] text-[#222222]">
                  "{testimonials[activeTestimonial].quote}"
                </p>
                <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonials[activeTestimonial].avatar}
                      alt={testimonials[activeTestimonial].name}
                      className="h-14 w-14 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium">{testimonials[activeTestimonial].name}</p>
                      <p className="text-sm text-[#666666]">{testimonials[activeTestimonial].role}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={prevTestimonial}
                      className="rounded-full border border-[#111111]/15 p-2.5 transition hover:bg-[#F2F2EE]"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={nextTestimonial}
                      className="rounded-full border border-[#111111]/15 p-2.5 transition hover:bg-[#F2F2EE]"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section id="contact" className="mx-auto w-[92%] max-w-7xl py-16 scroll-mt-28">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2rem] border border-[#FFFFFF]/40 bg-gradient-to-r from-[#ECE8E1] via-[#F2F2EE] to-[#ECE8E1] p-10 shadow-[0_30px_65px_rgba(17,17,17,0.09)] md:p-14"
          >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#C8A96B]/20 blur-3xl" />
            <p className="text-xs tracking-[0.18em] text-[#666666]">READY TO BEGIN</p>
            <h2 className="mt-3 max-w-2xl font-heading text-4xl leading-tight md:text-6xl">Find Your Dream Property</h2>
            <p className="mt-5 max-w-xl text-[#666666]">
              Connect with our advisors for personalized recommendations, curated shortlists, and private walkthroughs.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="tel:+919876543210"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-sm text-white"
              >
                <Phone size={16} />
                Call Now
              </a>
              <a
                href="https://wa.me/919876543210?text=Hi%20Subh%20Homes%2C%20I%20want%20to%20book%20a%20consultation."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#111111]/20 bg-white px-7 py-3.5 text-sm"
              >
                <MessageCircle size={16} />
                WhatsApp Inquiry
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="mt-14 bg-white py-14">
        <div className="mx-auto grid w-[92%] max-w-7xl gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="font-heading text-3xl">Subh Homes</p>
            <p className="mt-3 max-w-xs text-sm text-[#666666]">
              Curating premium Bangalore homes with architecture-led sensibility.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium">Quick Links</p>
            <div className="mt-4 space-y-2 text-sm text-[#666666]">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="block transition hover:text-[#111111]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium">Contact</p>
            <div className="mt-4 space-y-2 text-sm text-[#666666]">
              <p>+91 98765 43210</p>
              <p>hello@subhhomes.com</p>
              <p>Bangalore, Karnataka</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium">Social</p>
            <div className="mt-4 flex gap-3">
              {[Globe, Mail, X, MessageCircle].map((Icon, index) => (
                <a
                  href="#"
                  key={index}
                  className="rounded-full border border-[#111111]/15 p-2.5 text-[#555555] transition hover:bg-[#F2F2EE] hover:text-[#111111]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
