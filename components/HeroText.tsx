interface HeroTextProps {
  onConnect: () => void;
}

export default function HeroText({ onConnect }: HeroTextProps) {
  return (
    <div className="mt-6 sm:mt-7 max-w-xl lg:max-w-none text-[18px] sm:text-[17px] leading-relaxed font-normal text-zinc-500 paper:text-stone-600 dark:text-zinc-400 midnight:text-slate-400">
      <p>
        Based in{" "}
        <span className="font-medium text-zinc-800 paper:text-stone-900 dark:text-zinc-200 midnight:text-slate-100">
          Davao City, Philippines
        </span>
        , building web and mobile apps for everyday use.
      </p>

      <p className="mt-4">
        Every project is kept{" "}
        <span className="font-normal text-zinc-500 paper:text-stone-900 dark:text-zinc-400 midnight:text-slate-100">
          simple and lightweight
        </span>
        , with no unnecessary clutter.
      </p>

      <p className="mt-4">
        Focusing on{" "}
        <span className="font-medium text-zinc-800 paper:text-stone-900 dark:text-zinc-200 midnight:text-slate-100">
          clean design and smooth performance
        </span>{" "}
        makes the product easy to use.
      </p>

      <p className="mt-5">
        If you&apos;re building something,{" "}
        <button
          type="button"
          onClick={onConnect}
          className="font-medium text-zinc-800 paper:text-stone-900 dark:text-zinc-200 midnight:text-slate-100 underline underline-offset-4 decoration-zinc-300 dark:decoration-zinc-700 hover:decoration-zinc-900 dark:hover:decoration-zinc-100 transition-colors cursor-pointer"
        >
          Let&apos;s talk.
        </button>
      </p>
    </div>
  );
}