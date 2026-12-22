import "@fontsource-variable/inter";
import "@fontsource-variable/oswald";
import "./globals.css";
import Plan from "../components/Plan";
import Header, { Logo } from "../components/Header";
export const metadata = {
  title: "FitLog | Workout Library",
  description: "Browse twelve lifts, plan a session and log your progress.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Plan>
          <Header />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-line mt-20">
            <div className="wrap py-8 flex flex-wrap gap-4 items-center justify-between">
              <Logo />
              <p className="text-xs text-muted">
                © 2026 FitLog — Workout Library. Train hard, log honest.
              </p>
            </div>
          </footer>
        </Plan>
      </body>
    </html>
  );
}
