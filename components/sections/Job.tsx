import Image from "next/image";
import { experienceData } from "@/data/experience";

export default function Job() {
  return (
    <section className="mt-16 sm:mt-24 lg:mt-32">
      <div><div className="mb-10 sm:mb-16"><h2 className="font-incognito text-3xl sm:text-4xl mb-4 font-bold tracking-tight">Work Experience</h2></div></div>
      <div className="grid lg:grid-cols-2 grid-cols-1 gap-x-12 gap-y-10">
          {experienceData.map((job, index) => (
            <div key={job.id}>
            <div className="experience-row min-w-0 flex items-start gap-x-4 max-w-2xl relative">
              <div className={`experience-logo-tile ${job.logo.includes("djsce-trinity") ? "trinity-logo-tile" : ""} grid place-items-center ${job.isWhiteBgLogo ? "bg-white" : "bg-primary-bg "} border border-zinc-800 min-h-[68px] min-w-[68px] sm:min-h-[80px] sm:min-w-[80px] p-2 rounded-xl overflow-clip shrink-0 relative`}>
                <Image src={job.logo} className="object-contain duration-300" alt={`${job.company} logo`} width={56} height={56} />
              </div>
              <div className="min-w-0 flex flex-col items-start break-words">
                <h3 className="text-xl font-semibold break-words">{job.company}</h3>
                <p>{job.role} | {job.workplaceType}</p>
                <time className="text-sm text-zinc-500 mt-2 tracking-widest uppercase">{job.duration}</time>
                <ul className="tracking-tight text-zinc-400 my-4 list-disc pl-5 space-y-2">
                  {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </div>
            </div>
            </div>
          ))}
      </div>
    </section>
  );
}
