import { Mail, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteContent';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#1A1917] text-[#E4DED3] border-t border-[#2E2C28]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#2E2C28]">
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-white tracking-tight">
              Domo Communications
            </h2>
            <p className="text-sm leading-relaxed text-[#B4AEA3] max-w-sm">
              Bespoke slow travel across Japan’s mountain valleys, volcanic hot springs, and
              heritage towns—alongside global storytelling for Japanese craftspeople and
              creative enterprises.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 text-xs text-[#D6CEBE]">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#A63A2B]" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#A63A2B]" />
                <span className="tabular-nums">{CONTACT_INFO.phone}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#8D877C] uppercase">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'about' as PageId, label: 'About Us' },
                { id: 'experiences' as PageId, label: 'Experiences & Journeys' },
                { id: 'blog' as PageId, label: 'Japan Blog' },
                { id: 'contact' as PageId, label: 'Contact Us' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#/${item.id === 'home' ? '' : item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-[#D6CEBE] hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#8D877C] uppercase">
              Offices &amp; Expertise
            </h3>
            <div className="space-y-3 text-sm text-[#B4AEA3]">
              <div>
                <p className="text-white font-medium">Tokyo &amp; Los Angeles</p>
                <p className="text-xs leading-relaxed mt-1">
                  Field operations in Japan paired with client advisory and educational
                  partnerships in Southern California.
                </p>
              </div>
              <div>
                <p className="text-white font-medium">Regional Focus</p>
                <p className="text-xs leading-relaxed mt-1">
                  Tokyo · Kusatsu · Hakuba · Shiga Kogen · Beppu · Aizu Fukushima
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8D877C]">
          <p>&copy; {new Date().getFullYear()} Domo Communications. All rights reserved.</p>
          <p>
            Interactive mapping powered by Google Maps Platform (subject to{' '}
            <a
              href="https://maps.google.com/help/terms_maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#D6CEBE]"
            >
              Google Maps End User Terms
            </a>
            ).
          </p>
        </div>
      </div>
    </footer>
  );
}
