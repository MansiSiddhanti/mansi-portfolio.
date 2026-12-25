import type { ElementType } from "react";
import { motion } from "framer-motion";
import { BookOpen, Boxes, Cpu, Network } from "lucide-react";
import { GithubIcon } from "./Icons";
import { coursework } from "../data/portfolio";

const courseIcons: Record<string, ElementType> = { Network, Boxes, Cpu };

const ease = [0.22, 1, 0.36, 1] as const;

export default function Coursework({ inView }: { inView: boolean }) {
  return (
    <div className="mt-16">
      <div className="flex items-center gap-2 mb-2">
        <BookOpen size={15} className="text-violet-500" />
        <h3 className="text-xs font-semibold tracking-widest uppercase text-gray-400 dark:text-gray-500">
          Coursework &amp; lab work
        </h3>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-500 mb-6 max-w-3xl">
        Computer science fundamentals from my B.Tech labs, with the source code on GitHub.
      </p>

      <div className="grid md:grid-cols-3 gap-4 lg:gap-5 items-start">
        {coursework.map((course, i) => {
          const Icon = courseIcons[course.icon] ?? BookOpen;
          return (
            <motion.article
              key={course.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i + 0.4, duration: 0.6, ease }}
              className="flex flex-col h-full p-6 rounded-2xl bg-white dark:bg-white/[0.03] border border-gray-100 dark:border-white/5 hover:border-violet-200 dark:hover:border-violet-500/20 transition-colors duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-violet-500/10 flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-violet-600 dark:text-violet-400" />
                </span>
                <a
                  href={course.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors duration-200"
                  aria-label={`${course.title} on GitHub`}
                >
                  <GithubIcon size={15} />
                </a>
              </div>

              <h4 className="font-semibold text-gray-900 dark:text-white text-lg mb-1.5">{course.title}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{course.summary}</p>

              <ul className="space-y-2 mb-5">
                {course.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 dark:bg-violet-500 mt-2 shrink-0" />
                    {topic}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 mt-auto">
                {course.languages.map((language) => (
                  <span
                    key={language}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-gray-50 dark:bg-white/5 text-gray-500 dark:text-gray-400 border border-gray-100 dark:border-white/8"
                  >
                    {language}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
