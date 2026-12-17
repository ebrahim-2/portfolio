import { ArrowUp } from 'lucide-react'
import { GitHubIcon, LinkedInIcon, XIcon } from './SocialIcons'

const profiles = [
  { name: 'GitHub', icon: GitHubIcon, url: 'https://github.com/ebrahim-2' },
  {
    name: 'LinkedIn',
    icon: LinkedInIcon,
    url: 'https://www.linkedin.com/in/ebrahim-alkamesi-368470187/',
  },
  { name: 'X', icon: XIcon, url: 'https://x.com/ebrahim_kareem1' },
]

export function SocialLinks() {
  return (
    <div className="profiles">
      {profiles.map(({ name, icon: Icon, url }) => (
        <a
          key={name}
          aria-label={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon />
        </a>
      ))}
    </div>
  )
}

export function Footer() {
  return (
    <footer id="contact">
      <p>Let’s talk</p>
      {/* Keep Cloudflare from rewriting the link before React hydrates. */}
      <div
        dangerouslySetInnerHTML={{
          __html: `<!--email_off--><a class="email" href="mailto:contact@ebrahim.pro">
            contact@ebrahim.pro
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7 17 17 7M7 7h10v10"/>
            </svg>
          </a><!--/email_off-->`,
        }}
      />
      <div className="footer-row">
        <small>© {new Date().getFullYear()} Ebrahim Alkhamesi</small>
        <SocialLinks />
        <a className="inline-link" href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  )
}
