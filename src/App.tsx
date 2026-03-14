/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Mail } from "lucide-react";
import { motion } from "motion/react";
import { useState, FormEvent } from "react";

export default function App() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail("");
      // In a real app, you'd send this to your backend/service
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#E0F7FA] via-[#E1F5FE] to-[#F1F8E9] flex flex-col items-center justify-center p-6 font-sans selection:bg-cyan-200">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl w-full flex flex-col items-center"
      >
        {/* Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="w-20 h-20 bg-linear-to-br from-[#29B6F6] to-[#0288D1] rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-200/50 mb-10"
        >
          <Mail className="w-10 h-10 text-white" />
        </motion.div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[#101828] mb-4 leading-[1.2]">
          Something Amazing
          <span className="block bg-linear-to-r from-[#26C6DA] to-[#29B6F6] bg-clip-text text-transparent pb-2">
            Is Coming Soon
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-[#475467] text-lg md:text-xl max-w-xl mx-auto mb-12 leading-relaxed">
          We're crafting an exceptional experience just for you. Join our
          waitlist to be the first to know when we launch.
        </p>

        {/* Signup Form */}
        <div className="w-full max-w-lg">
          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-cyan-100 shadow-xl text-center"
            >
              <h3 className="text-xl font-semibold text-cyan-700 mb-2">You're on the list! 🚀</h3>
              <p className="text-gray-600">We'll notify you as soon as we're ready.</p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="mt-4 text-sm font-medium text-cyan-600 hover:text-cyan-700 underline underline-offset-4"
              >
                Sign up another email
              </button>
            </motion.div>
          ) : (
            <form 
              onSubmit={handleSubmit}
              className="bg-white p-2 rounded-3xl shadow-2xl shadow-cyan-200/40 flex flex-col sm:flex-row items-stretch gap-2 border border-white/50"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-4 bg-transparent outline-none text-lg text-[#101828] placeholder:text-gray-400"
              />
              <button
                type="submit"
                className="bg-linear-to-r from-[#00BCD4] to-[#29B6F6] text-white px-10 py-4 rounded-2xl font-bold text-lg hover:shadow-lg hover:shadow-cyan-300/50 active:scale-95 transition-all duration-200"
              >
                Notify Me
              </button>
            </form>
          )}
        </div>

        {/* Footer Text */}
        <p className="mt-8 text-[#667085] text-sm md:text-base font-medium">
          No spam, ever. Unsubscribe at any time.
        </p>
      </motion.div>

      {/* Decorative background elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-200/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-200/20 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}
