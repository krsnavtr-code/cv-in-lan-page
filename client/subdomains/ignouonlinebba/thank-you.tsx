"use client";

import Link from "next/link";
import Image from "next/image";
import CompliantFooter from "@/app/components/CompliantFooter";

const WA_NUMBER = "919266585858";

export default function IgnouOnlineBbaThankYou({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  subdomain = "ignouonlinebba",
}: {
  subdomain?: string;
}) {
  return (
    <div className="min-h-screen bg-[#f5f8fc] text-[#12233b] font-sans flex flex-col justify-between selection:bg-[#f3c64b] selection:text-[#071a36]">
      {/* Top Header */}
      <header className="bg-gradient-to-r from-[#06192f] to-[#103963] shadow-md border-b border-white/10">
        <div className="w-[min(1160px,92%)] mx-auto h-[74px] flex items-center justify-between">
          <Link href="/" className="flex flex-col">
            <span className="text-base sm:text-lg font-black text-white leading-tight">
              College<span className="text-[#f4c64b]">Vihar</span>
            </span>
            <span className="text-[10px] text-[#ffd56b] font-bold">
              Admission Guidance Portal
            </span>
          </Link>
          <Link
            href="/"
            className="text-xs sm:text-sm font-bold text-white/80 hover:text-white flex items-center gap-1.5 transition-colors"
          >
            ← Back to Program
          </Link>
        </div>
      </header>

      {/* Main Thank You Card */}
      <main className="w-[min(880px,92%)] mx-auto py-10 sm:py-16 my-auto">
        <div className="bg-white rounded-[28px] border border-[#e5ebf2] shadow-[0_20px_50px_rgba(7,26,54,0.08)] p-6 sm:p-10 md:p-12 text-center relative overflow-hidden">
          {/* Top Decorative accent */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#f3c64b] via-[#ffe79b] to-[#f3c64b]"></div>

          {/* Success Animated Icon */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-4xl sm:text-5xl font-black mb-6 border border-emerald-200 shadow-sm">
            ✓
          </div>

          <span className="inline-block px-3.5 py-1 bg-amber-50 text-amber-900 text-xs font-black rounded-full border border-amber-200 uppercase tracking-wider mb-3">
            Enquiry Received · January 2027 Admission Cycle
          </span>

          <h1 className="text-2xl sm:text-4xl font-black text-[#071a36] tracking-tight mb-3">
            Thank You for Your Enquiry!
          </h1>

          <p className="text-sm sm:text-base text-[#637289] max-w-xl mx-auto leading-relaxed mb-8">
            Your admission guidance request for{" "}
            <strong className="text-[#071a36]">
              IGNOU Online BBA
            </strong>{" "}
            has been successfully registered. Our certified academic counsellor will contact you shortly with the syllabus, fee schedule, and application steps.
          </p>

          {/* What happens next roadmap */}
          <div className="bg-[#f8fafc] rounded-2xl p-5 sm:p-7 border border-[#e5ebf2] text-left max-w-2xl mx-auto mb-8">
            <h2 className="text-xs font-black uppercase tracking-wider text-[#1768b6] mb-4">
              What Happens Next?
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-7 h-7 rounded-full bg-[#071a36] text-[#f3c64b] flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#071a36]">
                    Counselor Verification & Profile Review
                  </h3>
                  <p className="text-xs text-[#637289] mt-0.5">
                    Our advisor will verify your 10+2 (Senior Secondary) qualification and discuss your career goals and business management track.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-7 h-7 rounded-full bg-[#071a36] text-[#f3c64b] flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#071a36]">
                    Fee & Curriculum Breakdown
                  </h3>
                  <p className="text-xs text-[#637289] mt-0.5">
                    Receive complete details about the 6-semester fee schedule, digital study materials, and examination guidelines.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-7 h-7 rounded-full bg-[#071a36] text-[#f3c64b] flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#071a36]">
                    Samarth Portal Application Support
                  </h3>
                  <p className="text-xs text-[#637289] mt-0.5">
                    Get step-by-step assistance with DEB ID creation, ABC ID linking, and document upload on the IGNOU Samarth portal.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={`https://wa.me/${WA_NUMBER}?text=Hi%2C%20I%20just%20submitted%20my%20enquiry%20for%20IGNOU%20Online%20BBA%20and%20would%20like%20to%20speak%20with%20a%20counsellor.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#10b981] hover:bg-[#059669] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>💬</span> Chat on WhatsApp Now
            </a>
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#071a36] hover:bg-[#0e2d5c] text-white font-bold text-sm transition-all"
            >
              Explore Program Details
            </Link>
          </div>
        </div>
      </main>

      <CompliantFooter />
    </div>
  );
}
