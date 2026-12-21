import { Logo } from "./Navbar";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";
const year = new Date().getFullYear();
export default function Footer() {
  return (
    <footer className="border-t border-line bg-[#faf9f6] py-12 text-sm max-lg:pb-26">
      <div className="wrap-page">
        <div className="flex flex-wrap justify-between gap-8">
          <div>
            <Logo />
            <div
              className="mt-5 flex gap-4 text-muted"
              aria-label="Social media previews"
            >
              <Instagram size={20} />
              <Facebook size={20} />
              <Twitter size={20} />
            </div>
          </div>
          {[
            [
              ["about", "About Us"],
              ["", "Explore Trips"],
              ["mates", "Find Travel Mates"],
            ],
            [
              ["how-it-works", "How It Works"],
              ["help", "Help and Support"],
            ],
            [
              ["privacy", "Privacy Policy"],
              ["terms", "Terms and Conditions"],
            ],
          ].map((col) => (
            <div key={col[0][0]} className="grid content-start gap-4">
              {col.map(([path, label]) => (
                <Link key={path} className="hover:underline" to={"/" + path}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-line pt-5 text-muted">
          <p>
            © {year} TripMate · All trips and groups are fictional demo
            listings.
          </p>
          <a href="/credits.txt" className="underline">
            Photo credits
          </a>
        </div>
      </div>
    </footer>
  );
}
