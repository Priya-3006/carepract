"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import carepractCover from "./assets/carepract-cover.png";
import carepractLogo from "./assets/carepract-logo.png";

type TimeLeft = {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
};

const calculateTimeLeft = (target: Date): TimeLeft => {
  const difference = target.getTime() - new Date().getTime();

  if (difference <= 0) {
    return {
      days: "00",
      hours: "00",
      minutes: "00",
      seconds: "00",
    };
  }

  const secondsInDay = 1000 * 60 * 60 * 24;
  const days = Math.floor(difference / secondsInDay);
  const hours = Math.floor((difference % secondsInDay) / (1000 * 60 * 60));
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  const toTwoDigits = (value: number) => value.toString().padStart(2, "0");

  return {
    days: toTwoDigits(days),
    hours: toTwoDigits(hours),
    minutes: toTwoDigits(minutes),
    seconds: toTwoDigits(seconds),
  };
};

export default function Home() {
  const targetDate = useMemo(
    () => new Date("2026-01-22T00:00:00+05:30"),
    []
  );

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(targetDate)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const countdownItems = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <main className="flex min-h-dvh w-full bg-[#f3f6fb] overflow-hidden">
      <section className="grid min-h-dvh w-full overflow-hidden bg-white shadow-[0_32px_70px_rgba(20,40,80,0.12)] lg:grid-cols-2">
        <div className="relative z-10 h-full">
          <div className="flex h-full flex-col overflow-y-auto px-6 py-12 sm:px-10 md:px-16 lg:px-[6vw] xl:px-[8vw] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="mx-auto flex w-full max-w-[520px] flex-1 flex-col gap-12 text-left lg:gap-14">
              <div className="space-y-4">
                <Image
                  src={carepractLogo}
                  alt="CarePract logo"
                  className="h-[64px] w-auto"
                  priority
                />
                <p className="text-lg text-slate-900 font-medium">
                  Our website is currently undergoing renovations.
                </p>
              </div>

              <div className="space-y-8">
                <h1 className="text-[45px] -mt-10 font-semibold leading-tight text-[#0652C9] sm:text-[64px] sm:leading-[1.05]">
                  Coming Soon
                </h1>
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-6">
                  {countdownItems.map((item) => (
                    <div
                      key={item.label}
                      className="flex h-24 w-24 flex-col items-center justify-center rounded-full border bg-white text-center shadow-[0_12px_26px_rgba(19,42,85,0.12)] sm:h-28 sm:w-28"
                    >
                      <span className="text-3xl font-bold text-[#111a2c] sm:text-[40px]">
                        {item.value}
                      </span>
                      <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#7e879a]">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <form className="w-full">
                <div className="relative flex h-12 w-full max-w-[500px] items-center overflow-hidden rounded-lg border border-[#d2d7e1] bg-white shadow-[0_12px_24px_rgba(12,32,72,0.08)] focus-within:border-[#0a54d8] focus-within:ring-2 focus-within:ring-[rgba(10,84,216,0.18)]">
                  <input
                    type="email"
                    placeholder="Enter your Email"
                    className="h-full flex-1 bg-transparent px-6 text-base text-[#1b2435] placeholder:text-[#8a92a5] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-full min-w-[132px] bg-[#0a54d8] cursor-pointer text-base font-semibold text-white transition hover:bg-[#0a49bc] focus-visible:outline-none"
                  >
                    Subscribe
                  </button>
                </div>
              </form>

              <div className="space-y-4 text-[#1a2335]">
                <h2 className="text-[30px] font-bold text-[#111b2c]">Contact us</h2>
                <ul className="space-y-3 text-[17px] leading-relaxed text-[#1c2538]">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="h-5 w-5 text-[#111b2c]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 21s-6-4.8-6-10a6 6 0 1112 0c0 5.2-6 10-6 10z" />
                        <circle cx="12" cy="11" r="2.5" />
                      </svg>
                    </span>
                    <span>
                      Rayala Towers, No: 6, #781-785, Anna Salai,
                      <br />
                      Chennai, Tamil Nadu 600002.
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="mt-0.5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="h-5 w-5 text-[#111b2c]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 5h16v14H4z" />
                        <path d="M4 7l8 6 8-6" />
                      </svg>
                    </span>
                    <a
                      href="mailto:hello@carepract.com"
                      className="text-[#0a54d8] underline-offset-4 hover:underline"
                    >
                      hello@carepract.com
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="mt-0.5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="h-5 w-5 text-[#111b2c]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5.5 4.5L9 4l1.5 4.5-2 1a11.5 11.5 0 005 5l1-2L19 14.5l-.5 3.5c-.1.8-.7 1.4-1.5 1.5-7.4.5-13-5.1-12.5-12.5.1-.8.7-1.4 1.5-1.5z" />
                      </svg>
                    </span>
                    <a
                      href="tel:+919876543210"
                      className="text-[#0a54d8] underline-offset-4 hover:underline"
                    >
                      +91 98765 43210
                    </a>
                  </li>
                </ul>
              </div>

              <hr className="border-t -mt-6 border-[#dbe1ec]" />

              <p className="flex items-center -mt-8 gap-2 text-sm text-[#7d879d]">
                <span className="text-base">©</span>
                <span>
                  {new Date().getFullYear()} CarePract. All rights reserved.
                  {/* © 2026 CarePract. All rights reserved. */}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden bg-[#0a54d8] text-white">
          <div className="absolute inset-0">
            <Image
              src={carepractCover}
              alt="Travelers ready for medical journey"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(6,82,201,0.5)_88.56%)]" />
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[rgba(0,0,40,0.18)]" />

          <div className="relative flex h-full flex-col justify-end px-8 pb-14 pt-28 sm:px-12 md:px-16 lg:px-20">
            <div className="max-w-xl space-y-6 text-left">
              <h2 className="text-4xl font-semibold font-Gotham Rounded leading-tight tracking-tight text-white sm:text-[58px] sm:leading-[1.05]">
                Travel for Care.
                <br />
                Return with Confidence.
              </h2>
              <p className="text-xl font-Inter font-medium leading-relaxed text-white/95">
                Affordable, high-quality medical treatments with world-class facilities and expert doctors—designed for international patients.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
