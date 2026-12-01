import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 font-mono text-xs text-dim sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          <a href="#top" className="hover:text-fg">
            Back to top ↑
          </a>
        </p>
      </div>
    </footer>
  );
}
