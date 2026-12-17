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
        'MacBook Air M4',
        'My everyday laptop for building and testing mobile and web apps.',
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
        'Codex',
        'I use Codex to trace bugs, make changes across files and run tests.',
      ],
      [
        'Claude',
        'I use Claude to explore design choices and talk through tricky code.',
      ],
    ],
  },
  {
    name: 'Planning',
    items: [
      [
        'Google Calendar',
        'I schedule meetings and block out time for focused work.',
      ],
      ['Todoist', 'I keep track of daily tasks and follow-ups here.'],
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
