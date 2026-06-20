
import Link from 'next/link';

interface OpenSourceCardProps {
  title?: string;
  description?: string;
  link: string;
  gradient?: string;
}

export function OpenSourceCard({
  title = "Signal Over Noise",
  description = "The most valuable skill of our era is finding the signal in the noise. This open-source project explores language learning, communication and knowledge through discovery instead of memorization.",
  link,
  gradient = "from-[#ff751f] to-[#e66a1c]", 
}: OpenSourceCardProps) {
  return (
    <Link
      href={link}
      target="_blank"
      className="group block h-full"
    >
      <article
        className={`relative h-full w-full overflow-hidden rounded-xl bg-gradient-to-br ${gradient} p-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl`}
      >
        <div className="absolute inset-0 opacity-5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />

        <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-white/5 blur-3xl" />

        <div className="relative z-10 flex h-full flex-col justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-black/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white"></span>
              </span>
              Open Source Initiative
            </div>

            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white drop-shadow-lg">
              {title}
            </h2>

            <p className="text-base leading-relaxed text-white/95 drop-shadow-md">
              {description}
            </p>
          </div>

          <div className="mt-8">
            <div className="mb-4 text-sm text-white/80 drop-shadow-md">
              Learn • Explore • Contribute
            </div>

            <div className="flex items-center gap-2 font-semibold text-white transition-all group-hover:gap-4 drop-shadow-md">
              <span>Join the Journey</span>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}