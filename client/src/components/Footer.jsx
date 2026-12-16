import { site } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-edge2 py-8 text-center text-sm text-faint">
      <p className="m-0">&copy; {new Date().getFullYear()} {site.name}. Built with React and Tailwind CSS.</p>
    </footer>
  )
}
