import { UserPlus, ReceiptText, HandCoins, Play } from "lucide-react";

function HowItWorks() {
  const steps = [
    {
      number: "STEP 1",
      title: "Create your account.",
      description:
        "Get started by creating your account and setting up your business in simple steps.",
      icon: UserPlus,
    },
    {
      number: "STEP 2",
      title: "Record your sales.",
      description:
        "Capture every sale in seconds, record customers credit and other expenses.",
      icon: ReceiptText,
    },
    {
      number: "STEP 3",
      title: "Track payments and debts.",
      description:
        "Keep track of full and partial payments, and always know who owes your business.",
      icon: HandCoins,
    },
  ];

  return (
    <section
      id="how-it-works"
      className="bg-[#F5F6F4] px-5 py-20 md:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className=" font-sans mb-3 text-sm font-medium text-[#07865A] uppercase">
            How it works
          </p>

          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight text-[#1C2420] sm:text-3xl lg:text-4xl">
            keep your business records organized in a few simple steps.
          </h2>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.85fr] lg:gap-12">
          <div className="overflow-hidden rounded-[28px] border border-[#E4E8E4] bg-[#E8F5EE] shadow-sm">
         
            <div className="relative flex min-h-[340px] items-center justify-center p-6 sm:min-h-[430px] sm:p-10">
              {/* Play button */}
              <button
                type="button"
                aria-label="Watch how RAKOTA works"
                className="absolute flex size-20 items-center justify-center rounded-full bg-[#07865A] text-white shadow-lg transition duration-300 hover:scale-110 hover:bg-[#086548] sm:size-24"
              >
                <Play size={34} fill="currentColor" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-[#E4E8E4] bg-white/70 px-6 py-5 sm:px-8">
              <span className="font-sans text-xs text-[#89958D] sm:text-sm">
                Demo video coming soon
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="font-heading flex gap-3 rounded-[24px] p-5 border border-[#E4E8E4] bg-white  transition duration-300 hover:-translate-y-1 hover:border-[#A4CDBA] hover:shadow-sm sm:p-6"
                >
                  
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F5EE] text-[#07865A]">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>

                  {/* Text */}
                  <div className="pt-0.5">
                    <p className="font-sans mb-2 text-[13px] font-medium tracking-wide text-[#89958D]">
                      {step.number}
                    </p>

                    <h3 className=" font-heading text-[16px] font-medium tracking-tight text-[#1C2420] lg:text-[18px] ">
                      {step.title}
                    </h3>

                    <p className="font-heading mt-1 text-sm leading-7 text-[#68736C] sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
