export const metadata = {
  title: 'Uses',
  description:
    'The hardware, software and everyday tools I use to build products.',
}

const setup = [
  {
    name: 'Workstation',
    items: [
      [
        'ROG Strix laptop',
        'Ryzen 7, 24 GB of RAM and an RTX 3050 for development and builds.',
      ],
      [
        'KTC 34-inch curved monitor',
        'Enough room to keep the editor and a running app side by side.',
      ],
      [
        'Machenike mechanical keyboard',
        'My everyday keyboard for writing code.',
      ],
      ['Machenike mouse', 'A programmable mouse with adjustable sensitivity.'],
    ],
  },
  {
    name: 'Development',
    items: [
      [
        'Cursor',
        'My code editor, with AI assistance for navigating unfamiliar code and debugging.',
      ],
      [
        'Warp',
        'A terminal for running local apps and working with the command line.',
      ],
    ],
  },
  {
    name: 'Planning',
    items: [
      ['Notion', 'Where I keep project notes and longer documentation.'],
      ['Linear', 'For tracking issues and planning development work.'],
    ],
  },
]

export default function Uses() {
  return (
    <>
      <header className="page-heading">
        <h1>What I use</h1>
        <p className="lead">
          My desk setup and the tools I use to build software.
        </p>
      </header>
      {setup.map((group) => (
        <section className="tools" key={group.name}>
          <h2>{group.name}</h2>
          <dl>
            {group.items.map(([name, detail]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </>
  )
}
