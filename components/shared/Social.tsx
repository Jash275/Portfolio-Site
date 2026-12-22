import { socialLinks } from "@/data/social";

export default function Social({ names, className = "" }: { names?: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 ${className}`}>
      {socialLinks.filter(({ name }) => !names || names.includes(name)).map(({ name, url }) => (
        <li key={name}>
          <a
            href={url}
            {...(url.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer noopener" })}
            className="link inline-flex min-h-[44px] min-w-[44px] items-center"
          >
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
}
