export default function Features() {
  const features = [
    {
      icon: "shield_lock",
      title: "Secure Storage",
      description:
        "Nominee information is securely stored and protected with authentication and encryption.",
    },
    {
      icon: "verified_user",
      title: "Verified Access",
      description:
        "Organizations can securely verify nominee details with proper authorization.",
    },
    {
      icon: "sync",
      title: "Centralized Management",
      description:
        "Maintain one nominee profile that can be accessed across multiple services.",
    },
    {
      icon: "bolt",
      title: "Fast & Reliable",
      description:
        "Quick retrieval and seamless updates ensure an efficient experience.",
    },
  ];

  return (
    <section
      id="features"
      className="py-24 px-8 bg-[#0B0E14]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="text-primary font-semibold tracking-wide uppercase">
            Features
          </span>

          <h2
            className="text-4xl md:text-5xl font-bold text-white mt-4"
            style={{ fontFamily: "Hanken Grotesk" }}
          >
            Everything You Need
          </h2>

          <p className="mt-6 text-[#8B949E] max-w-2xl mx-auto text-lg">
            SecureNominee simplifies nominee management through one secure,
            centralized platform built for users and organizations.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-[#30363d] bg-[#161B22] p-8 hover:border-primary hover:-translate-y-2 transition-all duration-300"
            >

              <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-6">

                <span className="material-symbols-outlined text-white text-3xl">
                  {feature.icon}
                </span>

              </div>

              <h3
                className="text-xl font-semibold text-white mb-4"
                style={{ fontFamily: "Hanken Grotesk" }}
              >
                {feature.title}
              </h3>

              <p className="text-[#8B949E] leading-7">
                {feature.description}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}