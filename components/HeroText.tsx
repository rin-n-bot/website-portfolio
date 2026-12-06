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
    <div className="mt-6 text-[16px] font-normal tracking-normal text-zinc-500 dark:text-zinc-400">
      <p>
        I like to
        explore things and build that is<br/> usable and effortless.
      </p>

      <p className="mt-6">
        I build apps, websites and softwares<br/> that solve real
        problems people<br/> are actually dealing with.
      </p>

      <p className="mt-6">
        You can find me on<br/>{" "}
        {socialLinks.map((social, index) => {
          const isLast = index === socialLinks.length - 1;
          const isSecondToLast = index === socialLinks.length - 2;

          return (
            <span key={social.name}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200"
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