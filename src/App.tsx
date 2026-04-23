import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import hivLogo from './assets/7a171d44-0373-46ff-b032-13a17262e7ca.jpg'
import mythsPoster from './assets/61f08ed3-0585-45f0-96f1-0c23b3886934.jpg'

type FadeInProps = {
  delay: number
  duration: number
  className?: string
  children: ReactNode
}

function FadeIn({ delay, duration, className = '', children }: FadeInProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsVisible(true), delay)
    return () => window.clearTimeout(timer)
  }, [delay])

  return (
    <div
      className={`transition-opacity ${isVisible ? 'opacity-100' : 'opacity-0'} ${className}`}
      style={{ transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  )
}

type AnimatedHeadingProps = {
  text: string
}

function AnimatedHeading({ text }: AnimatedHeadingProps) {
  const [isVisible, setIsVisible] = useState(false)
  const lines = useMemo(() => text.split('\n'), [text])
  const charDelay = 30
  const initialDelay = 200

  useEffect(() => {
    const timer = window.setTimeout(() => setIsVisible(true), initialDelay)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <h1
      className="mb-4 text-4xl font-normal md:text-5xl lg:text-6xl xl:text-7xl"
      style={{ letterSpacing: '-0.04em' }}
    >
      {lines.map((line, lineIndex) => (
        <span key={`${line}-${lineIndex}`} className="block">
          {line.split('').map((char, charIndex) => {
            const delay =
              initialDelay +
              lineIndex * line.length * charDelay +
              charIndex * charDelay

            return (
              <span
                key={`${lineIndex}-${charIndex}-${char}`}
                className="inline-block"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateX(0)' : 'translateX(-18px)',
                  transition: `opacity 500ms ease, transform 500ms ease`,
                  transitionDelay: `${delay}ms`,
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            )
          })}
        </span>
      ))}
    </h1>
  )
}

const myths = [
  {
    myth: 'You can get HIV from mosquito bites.',
    fact: 'False. Mosquitoes do not spread HIV.',
    explain:
      'HIV cannot survive or multiply inside mosquitoes, so bites do not transmit HIV.',
    value: 'False',
  },
  {
    myth: 'HIV only affects certain groups of people.',
    fact: 'False. Anyone can get HIV regardless of gender, race, or lifestyle.',
    explain:
      'Risk comes from exposure, not identity, so prevention and testing are important for everyone.',
    value: 'False',
  },
  {
    myth: 'HIV and AIDS are the same thing.',
    fact: 'False. HIV is the virus; AIDS is the most advanced stage of HIV infection.',
    explain:
      'With treatment, many people living with HIV never develop AIDS.',
    value: 'False',
  },
  {
    myth: 'You can tell if someone has HIV by looking at them.',
    fact: 'False. People with HIV can look healthy.',
    explain:
      'The only way to know HIV status is through testing.',
    value: 'False',
  },
  {
    myth: 'There is no treatment for HIV.',
    fact: 'False. HIV can be managed with medication, and people can live long healthy lives.',
    explain:
      'Antiretroviral therapy (ART) lowers the virus and protects the immune system.',
    value: 'False',
  },
]

function App() {
  const [openFacts, setOpenFacts] = useState<number[]>([])
  const [isTipsOpen, setIsTipsOpen] = useState(false)
  const [isExploreOpen, setIsExploreOpen] = useState(false)
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0)

  const tipVideos = [
    { id: '-wuUnJlP8HI', url: 'https://youtu.be/-wuUnJlP8HI' },
    { id: 'OQnX8u9Y6e0', url: 'https://youtu.be/OQnX8u9Y6e0' },
    { id: 'vzKKVQwmvMM', url: 'https://youtu.be/vzKKVQwmvMM' },
    { id: 'h9JvNNj-EKU', url: 'https://youtu.be/h9JvNNj-EKU' },
  ]

  const openTipsModal = () => {
    setSelectedVideoIndex(0)
    setIsTipsOpen(true)
  }

  const toggleFact = (index: number) => {
    setOpenFacts((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index],
    )
  }

  return (
    <main className="bg-black font-sans text-white">
      <section className="relative min-h-screen overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="relative z-10 flex min-h-screen flex-col">
          <div className="px-6 pt-6 md:px-12 lg:px-16">
            <nav className="liquid-glass flex items-center justify-between rounded-xl px-4 py-2">
              <div className="flex items-center gap-3">
                <img
                  src={hivLogo}
                  alt="HIV/AIDS awareness logo"
                  className="h-10 w-10 rounded-full object-cover ring-1 ring-white/40 md:h-12 md:w-12"
                />
                <p className="text-lg font-semibold tracking-tight md:text-2xl">HIV/AIDS</p>
              </div>

              <div className="hidden gap-8 text-sm md:flex">
                {[
                  { label: 'What is HIV', href: '#what-is-hiv' },
                  { label: 'How It Spreads', href: '#spread' },
                  { label: 'Prevention', href: '#prevention' },
                  { label: 'Myths vs Facts', href: '#myths' },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="transition-colors duration-300 hover:text-gray-300"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={openTipsModal}
                className="rounded-lg bg-white px-6 py-2 text-sm font-medium text-black transition-colors duration-300 hover:bg-gray-100"
              >
                Get Tips
              </button>
            </nav>
          </div>

          <div className="flex flex-1 flex-col justify-end px-6 pb-12 md:px-12 lg:grid lg:grid-cols-2 lg:items-end lg:px-16 lg:pb-16">
            <div>
              <AnimatedHeading text={'Know HIV.\nProtect your future.'} />

              <FadeIn delay={800} duration={1000} className="mb-5">
                <p className="max-w-xl text-base text-gray-300 md:text-lg">
                  Learn clear, stigma-free facts about HIV/AIDS, how it spreads,
                  and how to stay safe every day.
                </p>
              </FadeIn>

              <FadeIn delay={1200} duration={1000}>
                <div className="flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={openTipsModal}
                    className="rounded-lg bg-white px-8 py-3 font-medium text-black"
                  >
                    Get Tips
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsExploreOpen(true)}
                    className="liquid-glass rounded-lg border border-white/20 px-8 py-3 font-medium text-white transition-colors duration-300 hover:bg-white hover:text-black"
                  >
                    Explore Now
                  </button>
                </div>
              </FadeIn>
            </div>

            <FadeIn
              delay={1400}
              duration={1000}
              className="mt-8 flex items-end justify-start lg:justify-end"
            >
              <div className="liquid-glass rounded-xl border border-white/20 px-6 py-3">
                <p className="text-base font-light leading-relaxed md:text-lg lg:text-xl">
                  🌿 Clean &amp; Professional
                  <br />
                  💜 Supportive &amp; Teen-Friendly
                  <br />
                  🩺 Health-Focused
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="px-6 py-14 md:px-12 lg:px-16" id="learn-more">
        <h2 className="mb-3 text-3xl font-medium md:text-4xl">
          HIV/AIDS Awareness for Teens
        </h2>
        <p className="max-w-3xl text-base text-gray-300 md:text-lg">
          Learn the facts, stay safe, and help stop the stigma.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#what-is-hiv"
            className="rounded-lg border border-white/20 px-5 py-2 text-sm transition-colors hover:bg-white hover:text-black"
          >
            Learn More
          </a>
          <a
            href="#prevention"
            className="rounded-lg border border-white/20 px-5 py-2 text-sm transition-colors hover:bg-white hover:text-black"
          >
            Prevention Tips
          </a>
          <a
            href="#myths"
            className="rounded-lg border border-white/20 px-5 py-2 text-sm transition-colors hover:bg-white hover:text-black"
          >
            Myths vs Facts
          </a>
        </div>
      </section>

      <section
        id="what-is-hiv"
        className="grid gap-4 border-y border-white/20 bg-black/80 px-6 py-14 md:px-12 lg:px-16"
      >
        <h3 className="text-2xl font-medium md:text-3xl">What is HIV/AIDS</h3>
        <p className="max-w-3xl text-gray-300">
          HIV stands for Human Immunodeficiency Virus. It is a virus that attacks
          the body&apos;s immune system, which is responsible for protecting us
          from infections and diseases. Specifically, HIV targets important cells
          called CD4 cells (or T cells), which help the body fight off harmful
          bacteria, viruses, and other pathogens.
        </p>
        <p className="max-w-3xl text-gray-300">
          Over time, if HIV is not treated, it gradually weakens the immune
          system by destroying these cells. As a result, the body becomes less
          able to defend itself against infections and illnesses that a healthy
          immune system could normally handle.
        </p>
        <p className="max-w-3xl text-gray-300">
          AIDS stands for Acquired Immunodeficiency Syndrome. It is the most
          advanced stage of HIV infection. A person is diagnosed with AIDS when
          their immune system is severely damaged and they develop serious
          infections or diseases known as opportunistic infections. These
          infections take advantage of the weakened immune system and can become
          life-threatening.
        </p>
        <p className="max-w-3xl text-gray-300">
          It is important to understand that not everyone with HIV will develop
          AIDS. With proper medical care and treatment such as antiretroviral
          therapy (ART), people living with HIV can live long, healthy lives and
          may never reach the stage of AIDS.
        </p>
        <p className="max-w-3xl text-gray-300">
          Although HIV is a serious condition, it is manageable with the right
          treatment and support. Learning about HIV/AIDS helps reduce fear,
          prevent the spread of the virus, and promote understanding and
          compassion for those living with it.
        </p>
      </section>

      <section className="px-6 py-14 md:px-12 lg:px-16" id="spread">
        <h3 className="mb-6 text-2xl font-medium md:text-3xl">How It Spreads</h3>
        <p className="mb-8 max-w-4xl text-base leading-relaxed text-gray-300 md:text-lg">
          HIV can be passed from one person to another through specific body fluids
          such as blood, semen, vaginal fluids, rectal fluids, and breast milk.
          Transmission happens when these fluids enter another person&apos;s body,
          usually through unprotected sex, shared injection equipment, or from
          mother to baby during pregnancy, birth, or breastfeeding. HIV is not
          spread through everyday contact, and understanding the difference helps
          reduce fear, stop misinformation, and protect communities.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="liquid-glass rounded-xl border border-white/20 p-6">
            <h4 className="mb-3 text-lg font-medium">Can spread through</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <span className="font-medium text-white">Unprotected sex:</span>{' '}
                vaginal, anal, or oral sex without protection increases risk.
              </li>
              <li>
                <span className="font-medium text-white">Sharing needles:</span>{' '}
                syringes and sharp tools can transfer infected blood.
              </li>
              <li>
                <span className="font-medium text-white">Unsafe blood transfusion:</span>{' '}
                rare in places with screening, but possible where blood is not tested.
              </li>
              <li>
                <span className="font-medium text-white">Mother to child:</span>{' '}
                during pregnancy, childbirth, or breastfeeding without treatment.
              </li>
            </ul>
          </div>
          <div className="liquid-glass rounded-xl border border-white/20 p-6">
            <h4 className="mb-3 text-lg font-medium">Not spread by</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <span className="font-medium text-white">Hugging and touching:</span>{' '}
                normal physical contact does not spread HIV.
              </li>
              <li>
                <span className="font-medium text-white">Sharing food or drinks:</span>{' '}
                HIV is not transmitted through saliva in daily activities.
              </li>
              <li>
                <span className="font-medium text-white">Mosquito bites:</span>{' '}
                insects do not carry or inject HIV from person to person.
              </li>
              <li>
                <span className="font-medium text-white">Coughing or sneezing:</span>{' '}
                HIV is not an airborne virus.
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-6 rounded-xl border border-amber-300/30 bg-amber-300/10 p-4 text-amber-100">
          Knowing exactly how HIV spreads helps people take smart precautions
          without stigmatizing or isolating people living with HIV.
        </div>
      </section>

      <section
        id="prevention"
        className="border-y border-white/20 px-6 py-14 md:px-12 lg:px-16"
      >
        <h3 className="mb-6 text-2xl font-medium md:text-3xl">
          Prevention Strategies
        </h3>
        <p className="mb-8 max-w-4xl text-base leading-relaxed text-gray-300 md:text-lg">
          HIV prevention is strongest when you combine multiple habits: safer sex,
          regular testing, honest communication with partners, and access to health
          services. Prevention is not about fear; it is about informed choices,
          self-respect, and protecting others. Small, consistent actions can make
          a lifelong difference for your health and your future.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              title: 'Use protection (condoms)',
              detail:
                'Using condoms correctly every time greatly lowers the chance of HIV and other sexually transmitted infections.',
            },
            {
              title: 'Get tested regularly',
              detail:
                'Testing helps you know your status early, start treatment quickly if needed, and prevent unknowingly passing HIV to others.',
            },
            {
              title: 'Avoid sharing needles',
              detail:
                'Never share needles, syringes, or sharp tools. Always use clean and sterile equipment.',
            },
            {
              title: 'Stay informed and educated',
              detail:
                'Learn from trusted health sources, ask questions, and challenge myths that spread fear and stigma.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-white/20 p-5">
              <p className="mb-2 text-lg font-medium text-white">{item.title}</p>
              <p className="text-gray-300">{item.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-4xl text-sm leading-relaxed text-gray-400 md:text-base">
          If available in your area, talk to a healthcare professional about PrEP
          (pre-exposure prophylaxis) and PEP (post-exposure prophylaxis). These are
          proven medical options that can further reduce HIV risk when used correctly.
        </p>
      </section>

      <section className="px-6 py-14 md:px-12 lg:px-16" id="stigma">
        <h3 className="mb-4 text-2xl font-medium md:text-3xl">
          Stigma and Discrimination
        </h3>
        <p className="max-w-3xl text-gray-300">
          Stigma is negative judgment or unfair treatment of people living with
          HIV. It can cause fear, isolation, and prevent people from getting
          testing and treatment.
        </p>
        <p className="mt-4 max-w-3xl text-white">
          People living with HIV deserve respect, support, and equal rights.
        </p>
      </section>

      <section
        id="myths"
        className="border-t border-white/20 bg-black/80 px-6 py-14 md:px-12 lg:px-16"
      >
        <h3 className="mb-6 text-2xl font-medium md:text-3xl">Myths vs Facts</h3>
        <p className="mb-6 max-w-3xl text-gray-300">
          Misinformation can cause fear and stigma. Tap each myth to reveal the fact,
          with a simple explanation of why it is true or false.
        </p>

        <div className="mb-8 overflow-hidden rounded-xl border border-white/20">
          <img
            src={mythsPoster}
            alt="HIV/AIDS awareness poster with prevention, myths and facts"
            className="w-full object-cover"
          />
        </div>

        <div className="overflow-hidden rounded-xl border border-white/20">
          <div className="space-y-3 p-3 md:p-5">
            {myths.map((item, index) => {
              const isOpen = openFacts.includes(index)
              return (
                <button
                  key={item.myth}
                  type="button"
                  onClick={() => toggleFact(index)}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.03] p-4 text-left transition-all duration-300 hover:border-white/35 hover:bg-white/[0.06]"
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div className="md:max-w-[68%]">
                      <p className="mb-1 text-xs uppercase tracking-[0.14em] text-gray-400">Myth</p>
                      <p className="text-lg leading-snug text-white">{item.myth}</p>
                    </div>

                    <div className="flex items-center gap-2 md:pt-5">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
                          item.value === 'True'
                            ? 'bg-emerald-200 text-emerald-900'
                            : 'bg-rose-200 text-rose-900'
                        }`}
                      >
                        {item.value === 'True' ? 'TRUE' : 'FALSE'}
                      </span>
                      <span className="text-sm text-gray-400">{isOpen ? 'Hide details' : 'Tap to reveal'}</span>
                    </div>
                  </div>

                  <div
                    className={`grid overflow-hidden transition-all duration-300 ${
                      isOpen ? 'mt-4 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-70'
                    }`}
                  >
                    <div className="min-h-0">
                      <div className="grid gap-3 border-t border-white/10 pt-4 md:grid-cols-2">
                        <div className="rounded-lg bg-black/30 p-3">
                          <p className="mb-1 text-xs uppercase tracking-[0.14em] text-cyan-300">Fact</p>
                          <p className="text-sm leading-relaxed text-gray-200">
                            {isOpen ? item.fact : 'Tap this card to reveal the fact.'}
                          </p>
                        </div>

                        <div className="rounded-lg bg-black/30 p-3">
                          <p className="mb-1 text-xs uppercase tracking-[0.14em] text-amber-300">
                            Simple Explanation
                          </p>
                          <p className="text-sm leading-relaxed text-gray-300">
                            {isOpen
                              ? item.explain
                              : 'A short explanation will appear here when opened.'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {isExploreOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 px-4">
          <div className="liquid-glass w-full max-w-3xl rounded-2xl border border-white/20 p-5 md:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-semibold md:text-2xl">Explore HIV/AIDS Awareness</h3>
              <button
                type="button"
                onClick={() => setIsExploreOpen(false)}
                className="rounded-lg border border-white/20 px-3 py-1 text-sm transition-colors hover:bg-white hover:text-black"
              >
                Close
              </button>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-gray-200 md:text-base">
              <p>
                Explore reliable and easy-to-understand information about HIV/AIDS.
                Learn how the virus spreads, the different ways it can be prevented,
                and the steps you can take to protect yourself and others. This
                section also helps you understand the importance of regular testing,
                safe practices, and making informed health decisions.
              </p>
              <p>
                Beyond the medical facts, you&apos;ll also discover how to support
                people living with HIV by promoting respect, empathy, and
                stigma-free attitudes. By learning the truth and sharing accurate
                information, you can help create a safer, more informed, and more
                accepting community for everyone.
              </p>
            </div>
          </div>
        </div>
      )}

      {isTipsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
          <div className="liquid-glass w-full max-w-4xl rounded-2xl border border-white/20 p-5 md:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-semibold md:text-2xl">HIV/AIDS Video Tips</h3>
              <button
                type="button"
                onClick={() => setIsTipsOpen(false)}
                className="rounded-lg border border-white/20 px-3 py-1 text-sm transition-colors hover:bg-white hover:text-black"
              >
                Close
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-[1.5fr_1fr]">
              <div className="overflow-hidden rounded-xl border border-white/20">
                <iframe
                  className="aspect-video w-full"
                  src={`https://www.youtube.com/embed/${tipVideos[selectedVideoIndex].id}`}
                  title="HIV/AIDS awareness video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              <div className="space-y-2">
                <p className="text-sm text-gray-300">Select a video to watch:</p>
                {tipVideos.map((video, index) => {
                  const isActive = selectedVideoIndex === index
                  return (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => setSelectedVideoIndex(index)}
                      className={`w-full rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                        isActive
                          ? 'border-white bg-white text-black'
                          : 'border-white/20 text-white hover:bg-white/10'
                      }`}
                    >
                      {video.url}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default App
