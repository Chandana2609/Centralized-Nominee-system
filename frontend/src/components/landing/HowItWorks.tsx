export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "person_add",
      title: "Create Your Account",
      description:
        "Register securely and create your personal nominee profile with authentication.",
    },
    {
      number: "02",
      icon: "badge",
      title: "Manage Nominee Details",
      description:
        "Add, update, and maintain nominee information in one centralized platform.",
    },
    {
      number: "03",
      icon: "verified",
      title: "Organization Verification",
      description:
        "Authorized organizations can securely verify nominee details whenever required.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-24 px-8 bg-[#0d1117]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="text-primary font-semibold uppercase tracking-wide">
            Process
          </span>

          <h2
            className="text-4xl md:text-5xl font-bold text-white mt-4"
            style={{ fontFamily: "Hanken Grotesk" }}
          >
            How SecureNominee Works
          </h2>

          <p className="mt-6 text-[#8B949E] max-w-3xl mx-auto text-lg">
            A simple three-step workflow that makes nominee management secure,
            centralized, and effortless.
          </p>

        </div>

        {/* Steps */}

        <div className="grid lg:grid-cols-3 gap-8">

          {steps.map((step) => (
            <div
              key={step.number}
              className="relative rounded-2xl border border-[#30363d] bg-[#161B22] p-8 hover:border-primary transition-all duration-300"
            >
              {/* Step Number */}

              <span className="absolute top-6 right-6 text-5xl font-bold text-white/5">
                {step.number}
              </span>

              {/* Icon */}

              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-6">

                <span className="material-symbols-outlined text-white text-4xl">
                  {step.icon}
                </span>

              </div>

              <h3
                className="text-2xl font-semibold text-white mb-4"
                style={{ fontFamily: "Hanken Grotesk" }}
              >
                {step.title}
              </h3>

              <p className="text-[#8B949E] leading-7">
                {step.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}