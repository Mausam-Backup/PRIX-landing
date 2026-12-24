import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://mausam5055.github.io/prix-landing-page/'),
  title: 'PRIX — AI code review for GitHub',
  description:
    'Trace downstream changes and check suggested fixes in your GitHub pull requests with PRIX, an open-source AI code reviewer for GitHub Actions.',
  icons: {
    icon: '/assets/images/prix.svg',
  },
  openGraph: {
    title: 'PRIX — AI code review for GitHub',
    description:
      'Follow a pull request from its first diff to a checked suggestion. Run PRIX in GitHub Actions with Groq or OpenAI.',
    type: 'website',
    images: ['/assets/images/social.png'],
  },
};

const PREPAINT_SCRIPT = `
(() => {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  try {
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
  } catch {}
  window.scrollTo(0, 0);
  document.documentElement.classList.add("booting");
  // Safety release if client scripts fail to initialize quickly
  setTimeout(() => document.documentElement.classList.remove("booting"), 2800);
  let theme;
  try { theme = localStorage.getItem("prix-theme"); } catch {}
  document.documentElement.dataset.theme = theme === "dark" || theme === "light" ? theme : "light";
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: PREPAINT_SCRIPT }} />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
