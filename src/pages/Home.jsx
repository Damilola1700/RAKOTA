import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import ShineSweep from "../component/text";
// import Testimonial from "../component/Testimonial";
import Testimonial from "../component/Testimonial";
import HowItWorks from "../component/How-it-works";
import { Link } from "react-router-dom";

import { ChevronDown } from "lucide-react";
import { AlertTriangle, Check, X } from "lucide-react";

function Home() {
  const faqs = [
    {
      question: "What is RAKOTA?",
      answer:
        "RAKOTA is a digital business notebook that helps you record sales, track expenses, manage payments and keep your everyday business activities organised in one place.",
    },
    {
      question: "Who can use RAKOTA?",
      answer:
        "RAKOTA is designed for small business owners, shop owners, traders and entrepreneurs who want a simple way to manage their daily business records.",
    },
    {
      question: "Is RAKOTA free to use?",
      answer:
        "You can get started with RAKOTA without complicated setup. Check our pricing information for details about available plans and features.",
    },
    {
      question: "Can I track my daily expenses?",
      answer:
        "Yes. You can record your daily business expenses and keep track of how much your business spends.",
    },
    {
      question: "Can I record partial payments?",
      answer:
        "Yes. You can record payments as they come in and keep track of the amount received and the remaining balance on a transaction.",
    },
    {
      question: "Can I access my records anytime?",
      answer:
        "Yes. Your business records are available through your RAKOTA account whenever you need them, provided you have an internet connection.",
    },
    {
      question: "Are my business records secure?",
      answer:
        "RAKOTA is designed to keep your business information protected. Your records are associated with your account, helping you access your business information securely.",
    },
  ];

  const problems = [
    {
      title: "Sales get lost in notebooks",
      text: "Handwritten records get misplaced, damaged or forgotten, so you never see the full picture.",
    },
    {
      title: "Credits are hard to track",
      text: "Without clear records, you forget who owes you and how much, and money stays unpaid.",
    },
    {
      title: "Expenses go unrecorded",
      text: "Small daily costs add up unnoticed, making it hard to know what you really spend.",
    },
    {
      title: "No clear view of performance",
      text: "Without summaries, you can't tell if your business is making a profit or a loss.",
    },
  ];

  const solutions = [
    {
      title: "Every sale in one place",
      text: "Record sales in seconds and find any transaction whenever you need it.",
    },
    {
      title: "Credits tracked clearly",
      text: "See who owes you, how much and since when, so you can follow up on time.",
    },
    {
      title: "Expenses recorded easily",
      text: "Log costs as they happen and see exactly where your money goes.",
    },
    {
      title: "Performance made simple",
      text: "Get clear summaries of sales, expenses and profit without doing any calculations.",
    },
  ];

  return (
    <>
      <section className=" bg-[#F5F6F4]">
        <Navbar />

        <section
          id="hero"
          className="  px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24 lg:px-20"
        >
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#07865A]/30 bg-[#07865A]/10 px-5 py-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#07865A] opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#07865A]" />
              </span>
              <p className="font-heading text-sm font-semibold text-[#07865A]">
                Made for everyday business owners
              </p>
            </div>

            <h1 className="font-heading mt-6 text-4xl font-bold leading-tight text-gray-900 md:text-6xl md:leading-[1.1]">
              Your business records.
              <br/>
              <ShineSweep className="text-[#07865A]">
                Clearer than ever.
              </ShineSweep>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-600 md:text-lg md:leading-8">
              Track sales, manage credits, record expenses, and understand your
              business performance — all in one simple place.
            </p>

            <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
              <Link
                to="/signup"
                className="font-heading w-full rounded-xl bg-[#07865A] px-10 py-4 text-center font-semibold text-white transition hover:bg-[#066b49] sm:w-auto"
              >
                Get Started
              </Link>

              <a
                href="#how-it-works"
                className="font-heading w-full rounded-xl border border-gray-300 bg-white px-10 py-4 font-semibold text-gray-900 transition hover:bg-gray-50 sm:w-auto"
              >
                View Demo
              </a>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 md:px-10 md:py-24 lg:px-20    ">
          <div className="mx-auto max-w-5xl">
            {/* Heading */}
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto mb-16 max-w-3xl text-center">
                <p className=" font-sans mb-3 text-sm font-medium text-[#07865A] uppercase">
                  Problem & Solution
                </p>

                <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight text-[#1C2420] sm:text-3xl lg:text-4xl">
                  From scattered records to organised business management.
                </h2>
              </div>
            </div>

            {/* Connector with RAKOTA logo mark */}
            <div className="relative mx-auto mt-14 h-14 w-full md:w-[calc(50%+1rem)] md:rounded-t-[40px] md:border-x-2 md:border-t-2 md:border-[#07865A]/25">
              <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#07865A]/25 bg-white shadow-sm md:top-0">
                {/* <img
                  src=""
                  alt="RAKOTA logo mark"
                  className="h-7 w-7 object-contain"
                /> */}
                <p className="font-medium object-contain items-center text-center text-[#2F5341]">
                  VS
                </p>
              </div>
            </div>

            {/* Cards */}
            <div className="mt-12 grid gap-14 md:mt-0 md:grid-cols-2 md:gap-8">
              {/* Problem card */}
              <div className="relative rounded-3xl bg-gray-200/70 px-6 pb-10 pt-14 md:px-8">
                <div className="absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-gray-400 text-white">
                  <AlertTriangle size={26} />
                </div>

                <h3 className="font-heading text-center text-xl font-bold text-gray-900 md:text-2xl">
                  The Record-Keeping Problem
                </h3>

                <ul className="mt-8 space-y-6">
                  {problems.map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/80 text-white">
                        <X size={14} strokeWidth={3} />
                      </span>
                      <div>
                        <p className="font-heading text-[15px] font-semibold text-gray-900">
                          {item.title}
                        </p>
                        <p className="font-sans mt-1 text-sm leading-6 text-gray-500">
                          {item.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solution card */}
              <div className="relative rounded-3xl border border-[#07865A]/30 bg-[#DDF5E7] px-6 pb-10 pt-14 md:px-8">
                <div className="absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-[#2F5341]">
                  <img
                    src="https://res.cloudinary.com/rur5cqsg/image/upload/Rakota_logo.png"
                    alt="RAKOTA"
                    className="h-7 w-7 object-contain"
                  />
                </div>

                <h3 className="font-heading text-center text-xl font-bold text-gray-900 md:text-2xl">
                  The RAKOTA Solution
                </h3>

                <ul className="mt-8 space-y-6">
                  {solutions.map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2F5341] text-white">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      <div>
                        <p className="font-heading text-[15px] font-semibold text-gray-900">
                          {item.title}
                        </p>
                        <p className="font-sans mt-1 text-sm leading-6 text-gray-600">
                          {item.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <HowItWorks />

        <Testimonial />

        {/* FAQ  */}
        <section id="faq" className="px-5 py-2 md:px-10 lg:px-20">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <p className="mb-3 text-sm font-medium text-green-700">FAQ</p>

              <h2 className="font-heading text-2xl font-semibold text-gray-900 md:text-4xl">
                Common questions we hear from business owners like you
              </h2>

              {/* <p className="mx-auto mt-3 max-w-xl text-gray-500">
                Answers to questions shop owners and traders often ask before
                they download.
              </p> */}
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group rounded-2xl border border-gray-200 bg-white px-5 py-6 transition-colors open:border-[#07865A] md:px-8"
                >
                  <summary className="font-heading flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-gray-900 md:text-[16px]">
                    {faq.question}

                    <ChevronDown
                      size={22}
                      className="shrink-0 text-gray-500 transition-transform duration-300 group-open:rotate-180"
                    />
                  </summary>

                  <p className="font-sans mt-5 max-w-3xl text-sm leading-7 text-gray-500 md:text-[15px]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-12 md:px-8 lg:px- ">
          <div className="h-[400px rounded-[32px] bg-[#2F5341]  g-gradient-to-r from-[#2F5341] to-[#135D27] px-6 py-16 text-center md:px-12 md:py-24">
            <h2 className="font-leading mx-auto max-w-4xl text-2xl font-bold leading-tight text-white md:text-3xl">
              Ready to take control of your business records?
            </h2>

            <p className="font-heading mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/80 md:text-[16px]">
              Make everyday business record-keeping easier. Start tracking your
              sales, expenses and payments with RAKOTA.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/signup"
                className="font-leading w-full rounded-xl bg-white px-12 py-4 font-semibold text-[#07865A] transition hover:bg-gray-100 sm:w-auto"
              >
                Get Started
              </Link>

              <a
                href="#how-it-works"
                className="font-leading w-full rounded-xl border border-white/60 px-12 py-4 font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                View Demo
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </section>
    </>
  );
}

export default Home;
