import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { StatsBar } from "@/components/landing/StatsBar";
import { MissionHero } from "@/components/landing/MissionHero";
import { ModeCards } from "@/components/landing/ModeCards";

export default async function HomePage() {
  const courseCount = await prisma.course.count();

  return (
    <div>
      <MissionHero />
      <StatsBar />
      <ModeCards courseCount={courseCount} />

      {/* Bottom CTA */}
      <section className="pb-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="rounded-3xl bg-brand p-10 md:p-16 shadow-xl">
            <p className="text-3xl md:text-4xl font-extrabold text-white">
              准备好接受任务了吗？
            </p>
            <p className="mt-4 text-brand-light text-lg">
              每天 15 分钟，让英语成为你的第二本能
            </p>
            <Link
              href="/courses"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-accent px-10 py-4 text-lg font-bold text-white shadow-xl shadow-accent/30 transition-all hover:bg-accent-hover hover:-translate-y-0.5"
            >
              🎯 立即执行任务
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
