import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, GitFork, Github, Star } from 'lucide-react';
import { personalData } from '../data/personalData';
import { editableGithubRepos } from '../data/credentialsData';

export default function GithubShowcase() {
  const [profile, setProfile] = useState(null);
  const [liveRepos, setLiveRepos] = useState([]);
  const [apiStatus, setApiStatus] = useState('loading'); // loading | live | fallback

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function fetchGithub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${personalData.githubUsername}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${personalData.githubUsername}/repos?sort=updated&per_page=12`,
            { signal: controller.signal }
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          if (active) setApiStatus('fallback');
          return;
        }

        const userData = await userRes.json();
        const reposData = await reposRes.json();
        const filteredRepos = Array.isArray(reposData)
          ? reposData
              .filter((repo) => !/fresh(\.?in\d*)?/i.test(repo.name || ''))
              .slice(0, 6)
          : [];

        if (active && filteredRepos.length > 0) {
          setProfile(userData);
          setLiveRepos(filteredRepos);
          setApiStatus('live');
        } else if (active) {
          setProfile(userData);
          setApiStatus('fallback');
        }
      } catch {
        if (active) setApiStatus('fallback');
      }
    }

    fetchGithub();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return (
    <section id="github" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-3xl p-6 sm:p-10"
        >
          {/* Header Row */}
          <div className="flex flex-col gap-6 border-b border-slate-800/80 pb-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-900 text-white shadow-inner">
                <Github className="h-7 w-7" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                    GitHub Integration
                  </span>
                  <span className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                    @{personalData.githubUsername}
                  </span>
                </div>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                  Code &amp; Repository Showcase
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  {apiStatus === 'live' && profile
                    ? `Live public GitHub repositories (${profile.public_repos ?? liveRepos.length} public repos)`
                    : 'Curated project repository showcase — connect live public repositories as they are published.'}
                </p>
              </div>
            </div>

            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-xl bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 px-5 py-3 text-xs font-semibold text-white transition-all hover:border-sky-400/60 hover:shadow-[0_0_25px_rgba(56,189,248,0.2)] md:self-center"
            >
              <Github className="h-4 w-4 text-sky-400" />
              <span>View GitHub Profile</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Repositories Grid */}
          {apiStatus === 'live' && liveRepos.length > 0 ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {liveRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition-all hover:border-sky-400/40 hover:bg-slate-900/90"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-300 group-hover:text-white truncate">
                        <Code2 className="h-3.5 w-3.5 shrink-0" />
                        {repo.name}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-sky-300" />
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-400 line-clamp-3">
                      {repo.description || 'Repository hosted on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-800/80 font-mono text-[11px] text-slate-400">
                    <span>{repo.language || 'Code'}</span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3 text-amber-400" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3 text-sky-400" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {editableGithubRepos.map((repo) => (
                <div
                  key={repo.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/55 p-5 transition-colors hover:border-sky-500/35"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-sky-300">
                        <Code2 className="h-4 w-4 text-cyan-400" />
                        {repo.name}
                      </span>
                      <span className="rounded-md border border-slate-700 bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                        {repo.language}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                      {repo.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {repo.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-slate-800 bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {repo.url ? (
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-sky-300 hover:underline"
                      >
                        Open Repo <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] text-slate-500">
                        URL editable in credentialsData.js
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
