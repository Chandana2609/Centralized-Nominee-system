export default function Benefits() {
  const userBenefits = [
    "One centralized nominee profile",
    "Quick and secure profile updates",
    "No repetitive nominee registrations",
    "Protected with authentication",
  ];

  const orgBenefits = [
    "Fast nominee verification",
    "Reduced paperwork and manual errors",
    "Secure access with authorization",
    "Reliable and consistent nominee records",
  ];

  return (
    <section
      id="benefits"
      className="py-24 px-8 bg-[#0B0E14]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="text-primary font-semibold uppercase tracking-wide">
            Benefits
          </span>

          <h2
            className="text-4xl md:text-5xl font-bold text-white mt-4"
            style={{ fontFamily: "Hanken Grotesk" }}
          >
            Built For Everyone
          </h2>

          <p className="mt-6 text-[#8B949E] max-w-3xl mx-auto text-lg">
            SecureNominee creates value for both individuals managing nominee
            information and organizations responsible for verification.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Users */}

          <div className="rounded-3xl border border-[#30363d] bg-[#161B22] p-10">

            <div className="flex items-center gap-4 mb-8">

              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center">

                <span className="material-symbols-outlined text-white text-4xl">
                  person
                </span>

              </div>

              <div>

                <h3
                  className="text-3xl font-bold text-white"
                  style={{ fontFamily: "Hanken Grotesk" }}
                >
                  For Users
                </h3>

                <p className="text-[#8B949E]">
                  Manage everything in one place
                </p>

              </div>

            </div>

            <div className="space-y-5">

              {userBenefits.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4"
                >
                  <span className="material-symbols-outlined text-primary">
                    check_circle
                  </span>

                  <span className="text-white">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </div>

          {/* Organizations */}

          <div className="rounded-3xl border border-[#30363d] bg-[#161B22] p-10">

            <div className="flex items-center gap-4 mb-8">

              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center">

                <span className="material-symbols-outlined text-white text-4xl">
                  business
                </span>

              </div>

              <div>

                <h3
                  className="text-3xl font-bold text-white"
                  style={{ fontFamily: "Hanken Grotesk" }}
                >
                  For Organizations
                </h3>

                <p className="text-[#8B949E]">
                  Faster and more secure verification
                </p>

              </div>

            </div>

            <div className="space-y-5">

              {orgBenefits.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4"
                >
                  <span className="material-symbols-outlined text-primary">
                    check_circle
                  </span>

                  <span className="text-white">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}