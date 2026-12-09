interface SocialLink {
  name: string;
  href: string;
}

const socialLinks: SocialLink[] = [
  { name: "GitHub", href: "https://github.com/rin-n-bot" },
  { name: "X", href: "https://x.com" },
  { name: "Instagram", href: "https://www.instagram.com" },
];

export default function HeroText() {
  return (
    <div className="mt-5 sm:mt-6 max-w-xl lg:max-w-none text-[18px] sm:text-[16px] font-normal tracking-normal text-zinc-500 paper:text-stone-600 dark:text-zinc-400">
      <p>
        I&apos;m a Software Developer based{" "}
        <br className="hidden lg:inline" />
         in the Philippines.
      </p>

      <p className="mt-4 sm:mt-6">
        I build apps, websites and softwares{" "}
        <br className="hidden lg:inline" />
        that solve real problems people{" "}
        <br className="hidden lg:inline" />
        are actually dealing with.
      </p>

      <p className="mt-4 sm:mt-6">
        Tinkering with ideas until they feel{" "}
        <br className="hidden lg:inline" />
        simple and effortless is my thing.
      </p>

      <p className="mt-4 sm:mt-6">
        You can find me on <br className="hidden lg:inline" />
        {socialLinks.map((social, index) => {
          const isLast = index === socialLinks.length - 1;
          const isSecondToLast = index === socialLinks.length - 2;

          return (
            <span key={social.name}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-zinc-800 paper:text-stone-900 underline-offset-4 hover:underline dark:text-zinc-200"
              >
                {social.name}
              </a>
              {isLast ? "." : isSecondToLast ? ", and " : ", "}
            </span>
          );
        })}
      </p>
    </div>
  );
}