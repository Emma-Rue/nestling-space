'use client'

import { useState, useEffect, Fragment } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FaRegCalendar, FaWhatsapp, FaInstagram } from 'react-icons/fa'
import { urlFor } from '@/lib/sanity'

interface SanityEvent {
  _id: string
  title: string
  date: string
  price: number
  status: string
  slug: { current: string }
  mainImage?: { asset: { _ref: string } }
  maxTickets?: number
  soldCount?: number
  eventType?: string
  isVirtual?: boolean
  platform?: string
}

interface PreviousEvent {
  _id: string
  title: string
  description?: string
  category?: string
  date?: string
  images?: Array<{ asset: { _ref: string } }>
  highlights?: string[]
}

const CATEGORY_LABELS: Record<string, string> = {
  brideShower: 'Bride Showers',
  childrenAtRisk: 'Children at Risk',
  workshop: 'Workshops',
  community: 'Community Events',
  counsellingEvent: 'Counselling Events',
}

const PARENTING_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfcGtKCGC6ChSAX5Y1wqtAJR63Y_yzcEo7NEZcT0wCNIirJrQ/viewform'

const PARENTING_TOPICS = [
  'Effective communication with children and teenagers',
  'Positive parenting and discipline',
  "Understanding children's emotional needs",
  'Managing challenging behaviours',
  'Strengthening parent-child relationships',
  'Navigating the teenage years',
]

// The Wellness Blueprint, WhatsApp group series (from its flyer).
const BLUEPRINT_TOPICS = [
  { title: 'Is it wrong to question God?', sub: 'When faith meets doubt', ref: 'Mark 9:24' },
  { title: 'Where are you, God?', sub: 'When God feels silent', ref: 'Psalm 13:1–2' },
  { title: "My parents' faith or my faith?", sub: 'Building a personal relationship with God', ref: 'Joshua 24:15 · John 4:42' },
  { title: 'I love God, but I keep falling', sub: 'The struggle with sin, habits and temptation', ref: 'Romans 7:19–25 · Romans 8:1' },
  { title: 'Church hurt is real', sub: 'When the people of God hurt you', ref: 'Psalm 147:3 · Hebrews 12:2' },
  { title: "God's will or my will?", sub: 'Relationships, career and major life decisions', ref: 'Proverbs 3:5–6 · Romans 12:2' },
  { title: 'Why am I still struggling?', sub: 'Faith, anxiety, emotional pain and mental health', ref: '1 Kings 19:4–8 · Philippians 4:6–7' },
  { title: 'Faith in the real world', sub: 'Staying rooted when everything competes for your heart', ref: 'Romans 12:2 · Colossians 2:6–7' },
]

// Dr Mugabe's talks, taken from the event flyers in /public/Images/flyers.
const SPEAKING = [
  {
    id: 'family-life-day',
    event: 'Family Life Day',
    eyebrow: 'Guest speaker · Family Life Day',
    theme: 'I will go with my family: family mental health',
    summary:
      'Dr Mugabe is the speaker at the Seventh-day Adventist Church Family Life Day, a full day on strengthening families and caring for mental health at home.',
    quote: '',
    details: [
      ['Speaker', 'Dr Mugabe'],
      ['Venue', 'Glenview 3 Main Church (SDA)'],
      ['Time', '8.30 – 16.45'],
      ['Theme verse', '2 Timothy 3:16–17'],
      ['Theme song', 'Hymn 194'],
    ],
    flyer: '/Images/flyers/family-life-day-dr-mugabe.webp',
    width: 742,
    height: 1080,
    alt: "Family Life Day flyer, Seventh-day Adventist Church Glenview 3: theme 'I will go with my family, family mental health', speaker Dr Mugabe, 8.30 to 16.45",
    cta: 'Ask about this event',
    whatsapp: 'Hello, I would like details about Family Life Day with Dr Mugabe.',
  },
  {
    id: 'zaam-day',
    event: 'ZAAM Day',
    eyebrow: 'Guest speaker · ZAAM Day · 28 November 2026',
    theme: 'Bloom where you are planted',
    summary:
      'A special Sabbath of hope, compassion and care for Zimbabwe Adventist AIDS Ministries (ZAAM) Day at Damofalls West SDA Church, with Dr Mugabe as guest speaker. All were welcome.',
    quote:
      '“Blessed is the man that trusteth in the LORD… For he shall be as a tree planted by the waters.” Jeremiah 17:7–8',
    details: [
      ['Speaker', 'Dr Mugabe'],
      ['Date', 'Saturday, 28 November 2026'],
      ['Venue', 'Damofalls West SDA Church'],
      ['Ministry', 'Zimbabwe Adventist AIDS Ministries (ZAAM)'],
    ],
    flyer: '/Images/flyers/zaam-day-dr-mugabe.webp',
    width: 900,
    height: 1125,
    alt: 'ZAAM Day flyer, Damofalls West Seventh-day Adventist Church: theme Bloom Where You Are Planted, guest speaker Dr Mugabe, Saturday 28 November 2026',
    cta: 'Invite Dr Mugabe to speak',
    whatsapp: 'Hello, I would like to invite Dr Mugabe to speak at our event.',
  },
]

export default function EventsPage() {
  const [upcomingEvents, setUpcomingEvents] = useState<SanityEvent[]>([])
  const [previousEvents, setPreviousEvents] = useState<PreviousEvent[]>([])
  const [loading, setLoading] = useState(!!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID)
  const [activeCategory, setActiveCategory] = useState<string>('all')

  useEffect(() => {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
    if (!projectId) return

    const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
    const base = `https://${projectId}.api.sanity.io/v2024-01-01/data/query/${dataset}`

    Promise.allSettled([
      fetch(`${base}?query=${encodeURIComponent('*[_type == "event" && status in ["upcoming","live"]] | order(date asc) { _id, title, date, price, status, slug, mainImage, maxTickets, eventType, isVirtual, platform }')}`)
        .then(r => r.json()),
      fetch(`${base}?query=${encodeURIComponent('*[_type == "previousEvent"] | order(date desc) { _id, title, description, category, date, images, highlights }')}`)
        .then(r => r.json()),
    ]).then(([eventsRes, prevRes]) => {
      if (eventsRes.status === 'fulfilled') {
        const events = eventsRes.value.result ?? []
        setUpcomingEvents(events)
      }
      if (prevRes.status === 'fulfilled') setPreviousEvents(prevRes.value.result ?? [])
      setLoading(false)
    })
  }, [])

  const categories = ['all', ...Array.from(new Set(previousEvents.map(e => e.category).filter(Boolean)))] as string[]
  const filteredPrev = activeCategory === 'all'
    ? previousEvents
    : previousEvents.filter(e => e.category === activeCategory)

  return (
    <main style={{ paddingTop: '72px' }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(160deg, var(--cream-dark) 0%, var(--cream) 100%)', padding: '80px 5% 60px', textAlign: 'center' }}>
        <span className="section-eyebrow">Community &amp; Learning</span>
        <h1 className="section-title" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}>Events &amp; <em>Webinars</em></h1>
        <p className="section-body" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Join live webinars, community gatherings, and workshops hosted by The Nestling Space. Learn, connect, and grow alongside others on the path to well-being.
        </p>
      </section>

      {/* Programmes open to join */}
      <section style={{ background: 'var(--white)', padding: '80px 5% 0' }} aria-labelledby="programmes">
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 id="programmes" className="section-title" style={{ marginBottom: '12px' }}>Join a <em>programme</em></h2>
          <p className="section-body" style={{ marginBottom: '40px' }}>
            Online workshops and group series with Dr M. Mugabe that you can join from anywhere.
          </p>

          <article id="teen-parenting-workshop" className="programme-card" aria-labelledby="tpw-title">
            <div>
              <span className="section-eyebrow">Online workshop · Google Meet · US$2</span>
              <h3 id="tpw-title" className="section-title" style={{ margin: '8px 0 12px', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                Teen parenting: raising confident, respectful and <em>resilient</em> children
              </h3>
              <p className="section-body">
                Parenting in today&apos;s changing world can be challenging. Join Dr M. Mugabe, family
                therapist, youth counsellor and life coach, for practical strategies to raise emotionally
                healthy children. For parents, guardians, caregivers and teachers of children aged 10–18.
              </p>
              <a
                href={PARENTING_FORM_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{ display: 'inline-flex', marginTop: '24px' }}
              >
                Register for the workshop
              </a>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-soft)', marginTop: '12px' }}>
                Registration is a short Google Form. The US$2 fee is paid before the session; you&apos;ll
                receive the Google Meet invitation by email.
              </p>
            </div>
            <div>
              <h4 className="body-strong" style={{ color: 'var(--ink)', marginBottom: '12px' }}>Topics in the series</h4>
              <ul className="check-list">
                {PARENTING_TOPICS.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </article>

          <article id="wellness-blueprint" className="featured-event" style={{ marginTop: '28px' }} aria-labelledby="wb-title">
            <a
              href="/Images/flyers/wellness-blueprint-whatsapp-series.webp"
              target="_blank"
              rel="noreferrer"
              aria-label="Open the full Wellness Blueprint flyer"
              style={{ display: 'block', borderRadius: '14px', overflow: 'hidden', boxShadow: 'var(--shadow-product)' }}
            >
              <Image
                src="/Images/flyers/wellness-blueprint-whatsapp-series.webp"
                alt="The Wellness Blueprint with Dr Mugabe, WhatsApp group series flyer: Spiritual Growth and Faith Struggles in Young Adults, eight topics"
                width={720}
                height={1080}
                sizes="(max-width: 900px) 360px, 340px"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </a>
            <div>
              <span className="section-eyebrow">WhatsApp group series</span>
              <h3 id="wb-title" className="section-title" style={{ margin: '8px 0 12px', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                The Wellness Blueprint: spiritual growth &amp; <em>faith struggles</em> in young adults
              </h3>
              <p className="section-body">
                Real conversations, practical tools and biblical insight with Dr Mucha Mugabe: clinical
                scientist, family mental health therapist, life coach, counsellor and evangelist.
              </p>
              <ol className="blueprint-list">
                {BLUEPRINT_TOPICS.map((t) => (
                  <li key={t.title}>
                    <strong>{t.title}</strong> <span>{t.sub}</span> <small>{t.ref}</small>
                  </li>
                ))}
              </ol>
              <a
                href={`https://wa.me/263773214886?text=${encodeURIComponent('Hello, I would like to join The Wellness Blueprint WhatsApp group.')}`}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{ display: 'inline-flex', gap: '8px', alignItems: 'center', background: '#25D366' }}
              >
                <FaWhatsapp /> Ask to join the group
              </a>
            </div>
          </article>

          <article id="week-of-prayer" className="featured-event" style={{ marginTop: '28px' }} aria-labelledby="wop-title">
            <a
              href="/Images/flyers/wellness-blueprint-week-of-prayer.webp"
              target="_blank"
              rel="noreferrer"
              aria-label="Open the full Week of Prayer flyer"
              style={{ display: 'block', borderRadius: '14px', overflow: 'hidden', boxShadow: 'var(--shadow-product)' }}
            >
              <Image
                src="/Images/flyers/wellness-blueprint-week-of-prayer.webp"
                alt="The Wellness Blueprint with Dr Mucha Mugabe, Week of Prayer flyer: send prayer requests on WhatsApp to 0717 267 093"
                width={762}
                height={1080}
                sizes="(max-width: 900px) 360px, 340px"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </a>
            <div>
              <span className="section-eyebrow">The Wellness Blueprint · Healing the Inner Design</span>
              <h3 id="wop-title" className="section-title" style={{ margin: '8px 0 12px', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                Week of <em>prayer</em>
              </h3>
              <blockquote style={{ margin: '0 0 16px', paddingLeft: '16px', borderLeft: '3px solid var(--sage)', color: 'var(--ink-secondary)', fontStyle: 'italic', fontSize: '0.95rem' }}>
                &ldquo;Cast all your anxiety on Him because He cares for you.&rdquo; 1 Peter 5:7
              </blockquote>
              <p className="section-body">
                This week we are setting aside time to seek God&apos;s presence and lift one another up in
                prayer. If you have a prayer request, for yourself, your family, your health, your work,
                your studies or any other need, we would be honoured to pray with and for you.
              </p>
              <p className="section-body" style={{ marginTop: '12px' }}>
                Inbox your prayer request on WhatsApp to <strong>0717 267 093</strong>. All prayer requests are treated with strict confidentiality. You do not have to walk alone.
              </p>
              <a
                href={`https://wa.me/263717267093?text=${encodeURIComponent('Hello, I have a prayer request for the Week of Prayer.')}`}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{ display: 'inline-flex', gap: '8px', alignItems: 'center', background: '#25D366', marginTop: '24px' }}
              >
                <FaWhatsapp /> Send a prayer request
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Dr Mugabe speaking engagements (from event flyers) */}
      <section style={{ background: 'var(--white)', padding: '80px 5% 0' }} aria-labelledby="speaking">
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 id="speaking" className="section-title" style={{ marginBottom: '12px' }}>Dr Mugabe <em>speaking</em></h2>
          <p className="section-body" style={{ marginBottom: '40px' }}>
            Talks on family life, mental health and hope at churches and community gatherings.
          </p>
          <div style={{ display: 'grid', gap: '28px' }}>
            {SPEAKING.map((talk) => (
              <article className="featured-event" key={talk.id} aria-labelledby={talk.id}>
                <a
                  href={talk.flyer}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open the full ${talk.event} flyer`}
                  style={{ display: 'block', borderRadius: '14px', overflow: 'hidden', boxShadow: 'var(--shadow-product)' }}
                >
                  <Image
                    src={talk.flyer}
                    alt={talk.alt}
                    width={talk.width}
                    height={talk.height}
                    sizes="(max-width: 900px) 360px, 340px"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </a>
                <div>
                  <span className="section-eyebrow">{talk.eyebrow}</span>
                  <h3 id={talk.id} className="section-title" style={{ margin: '8px 0 12px', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                    {talk.theme}
                  </h3>
                  <p className="section-body">{talk.summary}</p>
                  {talk.quote && (
                    <blockquote style={{ margin: '16px 0 0', paddingLeft: '16px', borderLeft: '3px solid var(--sage)', color: 'var(--ink-secondary)', fontStyle: 'italic', fontSize: '0.95rem' }}>
                      {talk.quote}
                    </blockquote>
                  )}
                  <dl>
                    {talk.details.map(([k, v]) => (
                      <Fragment key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </Fragment>
                    ))}
                  </dl>
                  <a
                    href={`https://wa.me/263773214886?text=${encodeURIComponent(talk.whatsapp)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                    style={{ display: 'inline-flex', gap: '8px', alignItems: 'center' }}
                  >
                    <FaWhatsapp /> {talk.cta}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section style={{ background: 'var(--white)', padding: '80px 5%' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 className="section-title" style={{ marginBottom: '12px' }}>Upcoming <em>Events</em></h2>
          <p className="section-body" style={{ marginBottom: '48px' }}>Secure your spot before tickets run out.</p>

          {loading && (
            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-soft)' }}>
              <div className="loader-bloom" style={{ margin: '0 auto 20px' }}><span></span><span></span><span></span></div>
              Loading events...
            </div>
          )}

          {!loading && upcomingEvents.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px', background: 'var(--cream)', borderRadius: '16px', color: 'var(--text-soft)' }}>
              <p style={{ fontSize: '1.1rem', marginBottom: '16px' }}>No upcoming events at the moment.</p>
              <p>Follow us on Instagram or WhatsApp to be the first to know when new events are announced.</p>
              <a href="https://wa.me/263773214886" target="_blank" rel="noreferrer" className="btn-primary" style={{ display: 'inline-flex', marginTop: '24px', background: '#25D366' }}>
                Follow on WhatsApp
              </a>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '28px' }}>
            {upcomingEvents.map((event) => {
              const remaining = event.maxTickets
                ? event.maxTickets - (event.soldCount ?? 0)
                : null
              const isFull = remaining !== null && remaining <= 0
              return (
                <div key={event._id} className="service-card" style={{ padding: '0', overflow: 'hidden' }}>
                  {event.mainImage && (
                    <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                      <Image
                        src={urlFor(event.mainImage).width(640).height(400).url()}
                        alt={event.title}
                        fill
                        style={{ objectFit: 'cover' }}
                        sizes="(max-width: 768px) 100vw, 400px"
                      />
                      {event.status === 'live' && (
                        <span style={{ position: 'absolute', top: '12px', left: '12px', background: '#e53e3e', color: '#fff', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.08em' }}>
                          LIVE NOW
                        </span>
                      )}
                    </div>
                  )}
                  <div style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <span style={{ background: 'var(--sage-pale)', color: 'var(--sage)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700' }}>
                        {event.isVirtual ? (event.platform ?? 'Online') : 'In Person'}
                      </span>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: '700', color: 'var(--sage)', fontSize: '1.2rem' }}>
                        ${event.price} USD
                      </span>
                    </div>
                    <h3 className="card-title" style={{ marginBottom: '8px' }}>{event.title}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-soft)', marginBottom: '6px' }}>
                      <FaRegCalendar style={{ marginRight: '6px' }} />
                      {new Date(event.date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                    {remaining !== null && (
                      <p style={{ fontSize: '0.82rem', color: isFull ? '#e53e3e' : remaining <= 5 ? '#d97706' : 'var(--text-soft)', marginBottom: '20px', fontWeight: isFull || remaining <= 5 ? '700' : '400' }}>
                        {isFull ? 'Sold Out' : `${remaining} spot${remaining === 1 ? '' : 's'} remaining`}
                      </p>
                    )}
                    {!isFull ? (
                      <Link href={`/events/${event._id}`} className="btn-primary" style={{ display: 'inline-flex', width: '100%', justifyContent: 'center', padding: '14px 20px' }}>
                        Buy Ticket
                      </Link>
                    ) : (
                      <button disabled style={{ width: '100%', padding: '14px', background: 'var(--beige)', color: 'var(--text-soft)', border: 'none', borderRadius: '50px', fontWeight: '700', cursor: 'not-allowed' }}>
                        Sold Out
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Previous Events */}
      <section style={{ background: 'var(--cream)', padding: '80px 5%' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 className="section-title" style={{ marginBottom: '12px' }}>Previous <em>Events</em></h2>
          <p className="section-body" style={{ marginBottom: '40px' }}>A gallery of the gatherings, workshops, and community events we have hosted.</p>

          {/* Category Filter */}
          {categories.length > 1 && (
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '40px' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '8px 20px',
                    borderRadius: '50px',
                    border: '1.5px solid',
                    borderColor: activeCategory === cat ? 'var(--sage)' : 'var(--beige)',
                    background: activeCategory === cat ? 'var(--sage)' : 'transparent',
                    color: activeCategory === cat ? 'var(--white)' : 'var(--text-mid)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {cat === 'all' ? 'All Events' : CATEGORY_LABELS[cat] ?? cat}
                </button>
              ))}
            </div>
          )}

          {!loading && filteredPrev.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-soft)' }}>
              No previous events in this category yet.
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {filteredPrev.map((ev) => (
              <div key={ev._id} style={{ background: 'var(--white)', borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-soft)' }}>
                {ev.images && ev.images.length > 0 && (
                  <div style={{ height: '180px', overflow: 'hidden', position: 'relative' }}>
                    <Image
                      src={urlFor(ev.images[0]).width(600).height(360).url()}
                      alt={ev.title}
                      fill
                      style={{ objectFit: 'cover' }}
                      sizes="(max-width: 768px) 100vw, 350px"
                    />
                  </div>
                )}
                <div style={{ padding: '24px' }}>
                  {ev.category && (
                    <span style={{ display: 'inline-block', background: 'var(--blush)', color: 'var(--text-mid)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', marginBottom: '10px' }}>
                      {CATEGORY_LABELS[ev.category] ?? ev.category}
                    </span>
                  )}
                  <h3 className="card-title">{ev.title}</h3>
                  {ev.description && <p className="card-desc" style={{ marginTop: '8px' }}>{ev.description}</p>}
                  {ev.date && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-soft)', marginTop: '12px' }}>
                      {new Date(ev.date).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                    </p>
                  )}
                  {ev.highlights && ev.highlights.length > 0 && (
                    <ul style={{ marginTop: '12px', paddingLeft: '0', listStyle: 'none' }}>
                      {ev.highlights.slice(0, 3).map((h, i) => (
                        <li key={i} style={{ fontSize: '0.82rem', color: 'var(--text-soft)', padding: '3px 0', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                          <span style={{ color: 'var(--sage)', flexShrink: 0 }}>✓</span>{h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--sage)', padding: '80px 5%', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'var(--white)', marginBottom: '16px' }}>
          Stay Connected
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
          Be the first to hear about new events, workshops, and webinars from The Nestling Space.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="https://wa.me/263773214886" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', background: '#25D366', color: '#fff', padding: '14px 28px', borderRadius: '50px', fontWeight: '700', textDecoration: 'none', fontSize: '0.9rem', gap: '8px', alignItems: 'center' }}>
            <FaWhatsapp /> Follow on WhatsApp
          </a>
          <a href="https://www.instagram.com/nestling_safe_space" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', background: 'transparent', color: '#fff', padding: '14px 28px', borderRadius: '50px', fontWeight: '700', textDecoration: 'none', fontSize: '0.9rem', border: '1.5px solid rgba(255,255,255,0.4)' }}>
            <FaInstagram style={{ marginRight: '8px' }} /> Instagram
          </a>
        </div>
      </section>
    </main>
  )
}
