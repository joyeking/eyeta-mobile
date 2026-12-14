import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import TabBar from "@/components/TabBar";
import Toast from "@/components/Toast";

export const metadata: Metadata = {
  title: "EYETA — Ethiopia Museum of Art and Science",
  description: "Book, locate and explore Ethiopian art, artists and exhibitions.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="stage">
          <aside className="stage-side">
            <div className="k">EYETA Mobile</div>
            <h2>Museum of<br />Art in Addis</h2>
            <p>The companion app to the EYETA 3D gallery. Book a tour, locate every room on the floor plan, and explore the collection artist by artist.</p>
            <nav className="stage-links">
              <a href="/">Onboarding</a><a href="/signup">Sign up</a><a href="/login">Log in</a><a href="/home">Home</a><a href="/artists">Artists A–Z</a><a href="/map">Floor plan</a><a href="/visit">Book a tour</a>
            </nav>
          </aside>
          <StoreProvider>
            <div className="phone">
              <div className="phone-scroll">{children}</div>
              <TabBar />
              <Toast />
              <div className="home-indicator" />
            </div>
          </StoreProvider>
          <aside className="stage-side right">
            <div className="k">Book · Locate · Explore</div>
            <h2>Ethiopia<br />in Paint</h2>
            <p>Mezgebu Tesema, Zerihun Yetmgeta, Julie Mehretu and the voices of Story &amp; Coffee — all in your pocket.</p>
            <nav className="stage-links">
              <a href="/menu">Menu</a><a href="/collections">Collections</a><a href="/exhibitions">Exhibitions</a><a href="/stories">Stories</a><a href="/profile">Profile</a>
            </nav>
          </aside>
        </div>
      </body>
    </html>
  );
}