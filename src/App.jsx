import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Analytics } from '@vercel/analytics/react'

const ASSETS = '/assets'

const WAITLIST_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSd46otCELvH__sjB9vhdTv-silgVNgd78SzikJEe3AB0FtPmA/formResponse'
const WAITLIST_EMAIL_FIELD = 'entry.332217762'

// Exact tile placement from the Figma hero background container (19:3843, 1920x1200 canvas).
// x/y are the wrapper positions; sq marks the square tiles (383.9^2), others are 409.5x454.25.
const HERO_TILES = [
  { x: 10.85, y: -384.11, img: 'hero-14' },
  { x: -98.41, y: -13.55, img: 'img-01', sq: true },
  { x: -233.28, y: 286.65, img: 'hero-07' },
  { x: -368.16, y: 657.22, img: 'hero-09' },
  { x: 345.2, y: -368.67, img: 'hero-03' },
  { x: 235.94, y: 1.89, img: 'img-02', sq: true },
  { x: 101.07, y: 302.1, img: 'first-light' },
  { x: -33.81, y: 672.66, img: 'spiderman' },
  { x: -168.68, y: 1043.22, img: 'hero-11' },
  { x: 577.11, y: -71.77, img: 'img-03' },
  { x: 467.85, y: 298.79, img: 'img-04', sq: true },
  { x: 332.98, y: 598.99, img: 'hero-07' },
  { x: 198.1, y: 969.55, img: 'img-05' },
  { x: 979.76, y: -243.96, img: 'img-06' },
  { x: 870.49, y: 126.6, img: 'img-07', sq: true },
  { x: 735.62, y: 426.8, img: 'hero-08' },
  { x: 600.75, y: 797.37, img: 'img-08' },
  { x: 465.87, y: 1167.93, img: 'hero-03' },
  { x: 1346.54, y: -317.61, img: 'hero-03' },
  { x: 1211.66, y: 52.95, img: 'img-09' },
  { x: 1102.4, y: 423.51, img: 'img-10', sq: true },
  { x: 967.52, y: 723.71, img: 'img-11' },
  { x: 832.65, y: 1094.27, img: 'hero-10' },
  { x: 1680.89, y: -302.17, img: 'hero-04' },
  { x: 1546.01, y: 68.39, img: 'img-12' },
  { x: 1436.75, y: 438.95, img: 'img-13', sq: true },
  { x: 1301.88, y: 739.16, img: 'img-14' },
  { x: 1167, y: 1109.72, img: 'hero-07' },
  { x: 1912.8, y: -5.28, img: 'hero-05' },
  { x: 1777.92, y: 365.29, img: 'img-13' },
  { x: 1668.66, y: 735.85, img: 'img-15', sq: true },
  { x: 1533.79, y: 1036.05, img: 'first-light' },
]

const FEATURES = [
  {
    title: 'Track',
    description:
      'Every game you play, synced automatically across playstation, xbox, and steam. one library, always up to date.',
    image: 'feature-track.jpg',
    className: 'bg-white text-black',
  },
  {
    title: 'Review',
    description:
      'Log what you finish, rate it, write a quick take. build a taste profile that actually looks like you.',
    image: 'feature-review.jpg',
    className: 'bg-[#5e6973] text-white',
  },
  {
    title: 'Community',
    description:
      'See what your friends are playing, follow gamers you trust, find your next favorite before it blows up.',
    image: 'feature-community.jpg',
    className: 'bg-brand text-white',
  },
]

const SOCIAL_LINKS = [
  { label: 'X', href: 'https://x.com/iplayd' },
  { label: 'Instagram', href: 'https://instagram.com/iplayd.games' },
]

function ArrowIcon({ className = 'size-[18px]' }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <path
        d="M17.545 17.124h-2.114V3.82L2.7 16.55l-1.495-1.495L13.936 2.325H.632V.21h16.913v16.913Z"
        fill="currentColor"
      />
    </svg>
  )
}

function Header() {
  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <div className="mx-4 mt-4 flex h-[64px] items-center justify-between rounded-full bg-white/5 pl-6 pr-3 backdrop-blur-[5px] sm:mx-6 sm:mt-5 sm:h-[84px] sm:pl-[50px] sm:pr-[21px]">
        <a href="#" className="flex items-center gap-3 sm:gap-4">
          <img
            src={`${ASSETS}/logo.png`}
            alt="iPlayd logo"
            className="size-9 sm:size-[46px]"
          />
          <span className="font-logo text-[26px] font-medium tracking-[-1.08px] text-white sm:text-[36px]">
            iPlayd
          </span>
        </a>
        <a
          href="#subscribe"
          className="flex h-[42px] items-center gap-3.5 rounded-full bg-brand px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#b50000] sm:px-[30px] sm:text-[17.8px]"
        >
          Join Waitlist
          <ArrowIcon className="size-[15px] sm:size-[18px]" />
        </a>
      </div>
    </div>
  )
}

function HeroCollage() {
  const sectionRef = useRef(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = sectionRef.current?.parentElement
    if (!el) return
    const update = () =>
      setScale(Math.max(el.clientWidth / 1920, el.clientHeight / 1200))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={sectionRef} className="absolute inset-0 overflow-hidden opacity-40" aria-hidden="true">
      <div
        className="absolute left-1/2 top-1/2 h-[1200px] w-[1920px]"
        style={{ transform: `translate(-50%, -50%) scale(${scale * 1.04})` }}
      >
        <div className="animate-collage-drift absolute inset-0">
          {HERO_TILES.map(({ x, y, img, sq }, i) => (
          <div
            key={i}
            className="absolute flex items-center justify-center"
            style={{
              left: x,
              top: y,
              width: sq ? 383.9 : 409.51,
              height: sq ? 383.9 : 454.25,
            }}
          >
            <div className="flex-none rotate-[20deg]">
              <div
                className="overflow-hidden"
                style={{ width: 299.52, height: sq ? 299.52 : 374.39 }}
              >
                <img src={`${ASSETS}/hero/${img}.png`} alt="" className="size-full object-cover" />
              </div>
            </div>
          </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="relative flex h-svh min-h-[600px] items-center justify-center overflow-hidden bg-black">
      <HeroCollage />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 px-6 text-center"
      >
        <h1 className="mx-auto max-w-[790px] text-[38px] font-medium leading-[1.1] tracking-[-0.539px] text-white md:text-[48px] lg:text-[58px] lg:leading-[63.9px]">
          Your gaming companion in your pocket
        </h1>
        <p className="mx-auto mt-8 max-w-[486px] text-[17px] leading-[1.35] text-white md:text-[22px] md:leading-[27px]">
          Track what you play, rate games, build collections, and discover your next favorite
        </p>

      </motion.div>
    </section>
  )
}

function FeatureCard({ title, description, image, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`group relative h-[440px] overflow-hidden rounded-[20px] lg:h-[499px] lg:flex-1 ${className}`}
    >
      <img
        src={`${ASSETS}/${image}`}
        alt=""
        className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex h-full flex-col justify-end p-[30px] transition-colors duration-500 group-hover:text-white">
        <h3 className="text-[33px] font-medium leading-[36px] tracking-[-0.539px]">{title}</h3>
        <p className="mt-4 max-w-[300px] text-[16px] font-medium leading-[19px] tracking-[-0.539px]">
          {description}
        </p>
      </div>
    </motion.div>
  )
}

function About() {
  return (
    <section id="about" className="bg-black px-6 pb-[100px] pt-[120px] lg:px-0">
      <div className="mx-auto flex w-full max-w-[1182px] flex-col items-center gap-[30px]">
        <div className="flex h-[40px] items-center justify-center rounded-full border border-white px-5">
          <span className="text-[18px] font-medium tracking-[-0.539px] text-white">About</span>
        </div>
        <h2 className="text-center text-[32px] font-medium leading-[48px] tracking-[-0.539px] text-white lg:text-[43px]">
          What Inside
        </h2>
        <div className="flex w-full flex-col gap-8 lg:flex-row lg:gap-[60px]">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  )
}

const SHARE_TWEETS = [
  "Just waitlisted for @iplayd by @0xratnakar - the letterboxd for gamers. can't wait!",
  'Just joined the @iplayd waitlist by @0xratnakar — the letterboxd for gamers. LFG 🎮',
  "Signed up for @iplayd by @0xratnakar. finally, a letterboxd for gamers. can't wait!",
  'On the @iplayd waitlist 🎮 the letterboxd for gamers, built by @0xratnakar. join me!',
  "Just got on the @iplayd waitlist by @0xratnakar — track, rate & discover games. can't wait!",
]

function shareOnX() {
  const text = SHARE_TWEETS[Math.floor(Math.random() * SHARE_TWEETS.length)]
  window.open(
    `https://x.com/intent/post?text=${encodeURIComponent(text)}`,
    '_blank',
    'noopener,noreferrer',
  )
}

function SubscribeForm() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const email = form.elements.email.value.trim()
    if (form.elements.nickname.value) return // honeypot: silently drop bots
    setStatus('sending')
    try {
      await fetch(WAITLIST_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ [WAITLIST_EMAIL_FIELD]: email }),
      })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form id="subscribe" className="w-full max-w-[611px] scroll-mt-32" onSubmit={handleSubmit}>
      <h2 className="text-[26px] font-medium leading-[36px] tracking-[-0.539px] text-black sm:text-[32px]">
        {status === 'success' ? 'Yayy, you did it' : 'Join waitlist today'}
      </h2>
      {status === 'success' ? (
        <>
          <p className="mt-5 text-[18px] font-medium tracking-[-0.539px] text-black">
            see you at launch, share with your friends.
          </p>
          <button
            type="button"
            onClick={shareOnX}
            className="mt-5 flex h-[42px] items-center gap-3.5 rounded-full bg-black px-[30px] text-[17.8px] font-medium tracking-[-0.539px] text-white transition-colors hover:bg-neutral-700"
          >
            Share on X
            <ArrowIcon />
          </button>
        </>
      ) : (
        <>
          <div className="mt-5 h-[64px] w-full max-w-[459px] rounded-[18px] border border-black/60 sm:h-[76px]">
            <input
              type="email"
              name="email"
              required
              pattern="[^@\s]+@[^@\s]+\.[^@\s]{2,}"
              title="Please enter a valid email address"
              placeholder="Enter Email"
              className="size-full rounded-[18px] bg-transparent px-[25px] text-[18px] font-medium text-black outline-none placeholder:text-black/60 focus:ring-2 focus:ring-brand/40"
            />
          </div>
          <input
            type="text"
            name="nickname"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-5 flex h-[42px] items-center gap-3.5 rounded-full bg-brand px-[30px] text-[17.8px] font-medium tracking-[-0.539px] text-white transition-colors hover:bg-[#b50000] disabled:opacity-60"
          >
            {status === 'sending' ? 'Joining…' : 'Join Waitlist'}
            <ArrowIcon />
          </button>
          {status === 'error' && (
            <p className="mt-3 text-[15px] font-medium text-brand">
              Something went wrong — please try again.
            </p>
          )}
        </>
      )}
    </form>
  )
}

function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto w-full max-w-[1222px] px-6 sm:px-10 xl:px-0">
        <div className="flex flex-col gap-14 py-[80px] lg:flex-row lg:items-start lg:justify-between lg:py-[120px]">
          <SubscribeForm />
          <div className="shrink-0 lg:text-right">
            <p className="text-[20px] font-medium tracking-[-0.539px] text-black/60">Socials</p>
            <ul className="mt-4 flex gap-8 lg:mt-5 lg:flex-col lg:items-end lg:gap-3">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[22px] font-medium leading-[24px] tracking-[-0.539px] text-black transition-opacity hover:opacity-60"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-black/10 py-8">
          <p className="text-[15px] font-medium leading-[16px] tracking-[-0.539px] text-black/70">
            © iPLAYD 2026 All Right Reserved
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-black font-sans antialiased">
      <Header />
      <Hero />
      <About />
      <Footer />
      <Analytics />
    </div>
  )
}
