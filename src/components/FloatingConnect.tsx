import Link from "next/link";
import { InstagramIcon } from "./InstagramIcon";

export function FloatingConnect() {
  return (
    <Link
      href="/contact"
      aria-label="Connect with Vaibhav Nirgude"
      className="group fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#ebbc4f]/50 bg-[#12100d] text-[#ebbc4f] shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ebbc4f] hover:bg-[#ebbc4f] hover:text-[#0a0a0a] hover:shadow-[0_14px_34px_rgba(235,188,79,0.22)]"
    >
      <InstagramIcon size={20} />
    </Link>
  );
}
