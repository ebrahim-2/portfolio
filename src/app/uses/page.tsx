import { Card } from '@/components/Card'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'

function ToolsSection({
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof Section>) {
  return (
    <Section {...props}>
      <ul role="list" className="space-y-16">
        {children}
      </ul>
    </Section>
  )
}

function Tool({
  title,
  href,
  children,
}: {
  title: string
  href?: string
  children: React.ReactNode
}) {
  return (
    <Card as="li">
      <Card.Title as="h3" href={href}>
        {title}
      </Card.Title>
      <Card.Description>{children}</Card.Description>
    </Card>
  )
}

export const metadata = {
  title: 'Uses',
  description: 'Software I use, gadgets I love, and other things I recommend.',
}

export default function Uses() {
  return (
    <SimpleLayout
      title="Software I use, gadgets I love, and other things I recommend."
      intro="I get asked a lot about the things I use to build software, stay productive, or buy to fool myself into thinking I’m being productive when I’m really just procrastinating. Here’s a big list of all of my favorite stuff."
    >
      <div className="space-y-20">
        <ToolsSection title="Workstation">
          <Tool title="ROG Strix Laptop, Ryzen 7, 24GB RAM, RTX 3050">
            My main workstation for development work. The Ryzen 7 processor and
            RTX 3050 graphics card handle everything from coding to light gaming
            seamlessly. The 24GB RAM ensures smooth multitasking and
            compilation.
          </Tool>
          <Tool title="KTC 34 Inch Curved Gaming Monitor">
            Perfect for immersive coding sessions and multitasking. The curved
            design reduces eye strain during long development hours and provides
            excellent color accuracy for both work and gaming.
          </Tool>
          <Tool title="Machenike Mechanical Gaming Keyboard">
            Excellent tactile feedback with mechanical switches. The gaming
            design includes RGB lighting and responsive keys that make long
            coding sessions more enjoyable.
          </Tool>
          <Tool title="Machenike Gaming Mouse">
            Ergonomic design with programmable buttons and precise tracking.
            Great for both development work and gaming, with customizable DPI
            settings for different tasks.
          </Tool>
        </ToolsSection>
        <ToolsSection title="Development tools">
          <Tool title="Cursor IDE">
            My primary code editor powered by AI. The AI assistance helps with
            code completion, debugging, and understanding complex codebases.
            Built on VS Code but with enhanced AI capabilities.
          </Tool>
          <Tool title="Warp">
            A modern, fast terminal with AI-powered features and beautiful UI.
            Makes terminal work more efficient with smart suggestions and
            collaborative features.
          </Tool>
        </ToolsSection>
        <ToolsSection title="Productivity">
          <Tool title="Notion">
            My all-in-one workspace for notes, documentation, project planning,
            and knowledge management. The flexibility of Notion allows me to
            create custom databases and templates for different types of work.
          </Tool>
          <Tool title="Linear">
            Issue tracking and project management tool that helps me stay
            organized with development tasks. Clean interface and powerful
            features for managing workflows and team collaboration.
          </Tool>
        </ToolsSection>
      </div>
    </SimpleLayout>
  )
}
