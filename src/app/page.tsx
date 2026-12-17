import LedgerDemo from '@/components/LedgerDemo'
import SkillLoop from '@/components/SkillLoop'
import { getAllProjects } from '@/lib/projects'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Retro from '@/components/Retro'
import Magnet from '@/components/Magnet'
import { DownloadCV } from '@/components/Resume'
import { MosaedFeature } from '@/components/Mosaed'
import './journey.css'

const chapters = [
  [
    '2019',
    'My first remote team',
    'I taught myself JavaScript and Python in Sana’a. In March 2019, I joined GroceriStar as a remote JavaScript intern. It was my first step from working through problems on my own to writing code for a team.',
  ],
  [
    '2020',
    'Shipping apps for clients',
    'As a freelancer, I took mobile apps from the first screens to release. I built Foodpoint in Flutter, then used Firebase to give Hezare and Fastwork a backend. On Fastwork, that meant thinking through how people would organize their tasks and pick up where they left off.',
  ],
  [
    '2022',
    'Joining Move Forward',
    'I joined as a founding software developer in May. My work started before anyone opened an editor. I helped map how people would use each product, then worked with designers and developers to build the tools behind it. For Talabya, that meant building both the merchant portal and the admin panel.',
  ],
  [
    '2023',
    'One booking, three calendars',
    'With Malaeb, I built the dashboard that helped staff manage sports venues. At Ehjezlee, I led the project and designed the database and API. A guest, a chalet owner and a support agent could all be looking at the same date. A booking on one screen had to change what the other two could offer.',
  ],
  [
    '2024',
    '“What about somewhere cheaper?”',
    'I built a search assistant for Ehjezlee. A guest could ask for a chalet near the beach, then change their budget without typing everything again. I connected the chat to real property listings using FastAPI, LangGraph and WebSockets.',
  ],
  [
    '2026',
    'Building my own product',
    'A seller has just taken a partial payment. The customer wants to know what’s left. The phone is offline. That’s the moment I designed Mosaed around. I built a local ledger that saves the payment immediately, then syncs it so the customer can check their own balance.',
  ],
]
const skills = [
  [
    'Mobile',
    'Flutter, Dart, React Native, Expo',
    'I built client apps in Flutter and took them through release. For Mosaed, I use React Native and Expo to share the mobile experience across iOS and Android.',
  ],
  [
    'Web',
    'TypeScript, React, Next.js',
    'I build the screens behind everyday operations, from a venue calendar in Malaeb to a month of payments in Mosaed. This portfolio runs on Next.js.',
  ],
  [
    'APIs and data',
    'Node.js, NestJS, MongoDB, SQLite, Supabase',
    'I designed the relationships between guests, properties and bookings in Ehjezlee. In Mosaed, I use SQLite to keep a working copy of the ledger on the phone.',
  ],
  [
    'AI and search',
    'Python, FastAPI, OpenAI, LangGraph, WebSockets',
    'I connect a conversation to a database. In Ehjezlee, I turned a guest’s description into property filters and kept track of those choices across follow-up questions.',
  ],
  [
    'Product and team',
    'Requirements, system design, delivery',
    'I work with designers and developers to decide how a feature should behave. At Ehjezlee, I led the project from database design through deployment on a VPS.',
  ],
]
export default async function Home() {
  const total = (await getAllProjects()).length
  return (
    <div className="memoir">
      <div className="book">
        <section className="opening">
          <div>
            <h1>
              <em>I’m</em> <em>Ebrahim</em>
              <br />
              <em>
                Alkhamesi<span>.</span>
              </em>
            </h1>
            <p>
              I’m a self-taught software engineer and founder. I went from
              building booking platforms to creating{' '}
              <Link className="text-link" href="/projects/mosaed">
                Mosaed
              </Link>
              , an offline ledger for people who sell on credit.
            </p>
            <div className="start">
              <Magnet padding={35} maxOffset={7} magnetStrength={5}>
                <a className="pill" href="#journey">
                  Follow my journey <ArrowDown />
                </a>
              </Magnet>
              <DownloadCV />
            </div>
          </div>
        </section>
        <Retro />
        <section className="storyline" id="journey">
          <div className="pin">
            <h2>My journey</h2>
            <p>Six stops from my first internship to Mosaed.</p>

            <Link className="inline-link" href="/projects">
              Explore all projects <ArrowUpRight size={17} />
            </Link>
          </div>
          <div>
            {chapters.map(([year, title, text], i) => (
              <article key={year} id={'year-' + year}>
                <time>{year}</time>
                <h3>{title}</h3>
                <p>{text}</p>
                {i === 5 && <a href="#demo">Try the offline demo</a>}
                {i === 1 && (
                  <Link href="/projects/fastwork">Inside Fastwork</Link>
                )}
                {i === 2 && (
                  <Link href="/projects/talabya-platform">
                    The Talabya project
                  </Link>
                )}
                {i === 3 && (
                  <>
                    <Link href="/projects/malaeb-yemen">Malaeb Yemen</Link>
                    <Link href="/projects/ehjezlee-platform">Ehjezlee</Link>
                  </>
                )}
                {i === 4 && (
                  <Link href="/projects/ai-assistant-ehjezlee">
                    How the assistant works
                  </Link>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
      <MosaedFeature />
      <LedgerDemo />
      <section id="skills" className="expertise">
        <h2>My skills</h2>
        <SkillLoop total={total} />
        {skills.map(([title, tools, example]) => (
          <div key={title}>
            <h3>{title}</h3>
            <div>
              <strong>{tools}</strong>
              <p>{example}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
