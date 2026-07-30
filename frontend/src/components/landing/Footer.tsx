import Link from "next/link";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-[#30363d] bg-[#0B0E14]"
    >
      <div className="max-w-7xl mx-auto px-8 py-12">

        <div className="grid lg:grid-cols-3 gap-12">

          {/* Brand */}

          <div>

            <div className="flex items-center gap-3 mb-5">

              <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center">

                <span className="material-symbols-outlined text-white">
                  shield_lock
                </span>

              </div>

              <div>

                <h2
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: "Hanken Grotesk" }}
                >
                  SecureNominee
                </h2>

                <p className="text-sm text-[#8B949E]">
                  Secure Digital Nominee Platform
                </p>

              </div>

            </div>

            <p className="text-[#8B949E] leading-7 max-w-sm">
              A centralized platform for securely managing nominee
              information and enabling trusted verification across
              organizations.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-white font-semibold mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">

              <a
                href="#features"
                className="text-[#8B949E] hover:text-white transition"
              >
                Features
              </a>

              <a
                href="#how-it-works"
                className="text-[#8B949E] hover:text-white transition"
              >
                How It Works
              </a>

              <a
                href="#benefits"
                className="text-[#8B949E] hover:text-white transition"
              >
                Benefits
              </a>

              <Link
                href="/login"
                className="text-[#8B949E] hover:text-white transition"
              >
                Login
              </Link>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-white font-semibold mb-5">
              Contact
            </h3>

            <div className="space-y-4 text-[#8B949E]">

              <div className="flex items-center gap-3">

                <span className="material-symbols-outlined text-primary">
                  email
                </span>

               

              </div>

              <div className="flex items-center gap-3">

                <span className="material-symbols-outlined text-primary">
                  language
                </span>

               
              </div>

              <div className="flex items-center gap-3">

                <span className="material-symbols-outlined text-primary">
                  verified_user
                </span>

                <span>Secure • Reliable • Trusted</span>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-12 pt-6 border-t border-[#30363d] flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-[#8B949E]">
            © 2026 SecureNominee. All rights reserved.
          </p>

          <a
            href="#top"
            className="flex items-center gap-2 text-[#8B949E] hover:text-white transition"
          >
            <span>Back to Top</span>

            <span className="material-symbols-outlined">
              keyboard_arrow_up
            </span>
          </a>

        </div>

      </div>
    </footer>
  );
}