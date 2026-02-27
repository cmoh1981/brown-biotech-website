import { FlaskConical, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-white/10 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-cta flex items-center justify-center">
                <FlaskConical className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">Brown Biotech</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              AI-powered drug discovery for small molecules and peptides.
              From target to lead candidate in days, not years.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white mb-5 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {["About", "Platform", "Services", "Why Us", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(" ", "-")}`}
                      className="text-sm text-gray-400 hover:text-primary-light transition-colors duration-200 cursor-pointer"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white mb-5 uppercase tracking-wider">
              Contact
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gray-500" />
                <a
                  href="tel:+82-62-715-5377"
                  className="text-sm text-gray-400 hover:text-primary-light transition-colors duration-200 cursor-pointer"
                >
                  +82-62-715-5377
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gray-500" />
                <a
                  href="mailto:brownbio.ocm@gmail.com"
                  className="text-sm text-gray-400 hover:text-primary-light transition-colors duration-200 cursor-pointer"
                >
                  brownbio.ocm@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-gray-500 font-[family-name:var(--font-mono)]">
            &copy; {new Date().getFullYear()} Brown Biotech Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
