import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Boxes,
  Check,
  Globe,
  Layers,
  Rocket,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/* ---------- decorative layers (static, no hooks) ---------- */

function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 opacity-[0.035]"
      style={{ backgroundImage: NOISE, backgroundSize: "160px 160px" }}
    />
  );
}

function Glow({
  className,
  color = "rgb(123 156 255 / 0.28)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute rounded-full", className)}
      style={{
        background: `radial-gradient(circle, ${color} 0%, transparent 68%)`,
        filter: "blur(56px)",
      }}
    />
  );
}

function GridLines({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgb(123 156 255 / 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgb(123 156 255 / 0.07) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
        maskImage:
          "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)",
        WebkitMaskImage:
          "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)",
      }}
    />
  );
}

function DotGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        backgroundImage: "radial-gradient(rgb(123 156 255 / 0.14) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    />
  );
}

/* ---------- data ---------- */

const scorecard = [
  { value: "20+", label: "аккаунтов в экосистеме" },
  {
    value: "6",
    label: "площадок: YouTube, TikTok, IG, Pinterest, WeChat, LinkedIn",
  },
  { value: "3", label: "воронки: опт, франшиза, бренд" },
];

const pipeline = [
  {
    icon: Boxes,
    title: "Источник",
    items: ["товар и новинки", "фабрика / Китай", "кейс клиента"],
  },
  {
    icon: Sparkles,
    title: "AI-конвейер",
    items: ["Reels и TikTok", "статья и карусель", "обложки и SEO-страницы"],
  },
  {
    icon: Globe,
    title: "Площадки",
    items: ["20+ аккаунтов", "6 сетей и языки", "автопостинг"],
  },
  {
    icon: BarChart3,
    title: "Аналитика",
    items: ["контент → переход", "переход → заявка", "ROI по форматам"],
  },
];

const phases = [
  {
    num: "01",
    period: "Дни 1–30",
    title: "Аудит и единый процесс",
    icon: Search,
    items: [
      "Аудит всех аккаунтов и площадок — включая неактивные YouTube, WeChat, LinkedIn",
      "ЦА и конкуренты по каждой воронке: опт, франшиза, бренд",
      "Технический SEO-аудит сайта + сбор семантического ядра",
      "Единый контент-процесс: рубрики, матрица, стандарты оформления",
      "Сквозная аналитика: UTM → контент → переход → заявка",
    ],
  },
  {
    num: "02",
    period: "Дни 31–60",
    title: "Запуск контент-конвейера",
    icon: Rocket,
    items: [
      "Контент-конвейер: один источник (товар, новинка, фабрика) → форматы и площадки",
      "AI-пайплайн генерации (статьи, карусели, обложки) + автопостинг",
      "Первые воронки с CTA: прайс, подборка, консультация",
      "SEO-контент вокруг запросов «оптом» на lifestylecentre.ru",
      "Работа с комментариями: целевые → в личку / автоответы",
    ],
  },
  {
    num: "03",
    period: "Дни 61–90",
    title: "Масштабирование",
    icon: TrendingUp,
    items: [
      "Масштабирование лучших форматов — по данным, а не «зашло»",
      "Автоматизация реюзабельности и уникализации контента под аккаунты",
      "B2B-лидогенерация + франшизная воронка",
      "Первый прогноз ROI по контентным направлениям",
    ],
  },
];

const outcomes = [
  "Единый контент-процесс вместо хаоса публикаций",
  "Сквозная аналитика «контент → переход → заявка → продажа»",
  "Первые рабочие воронки: B2B-опт и франшиза",
  "Система, готовая к масштабированию на регионы и точки",
];

const whyMe = [
  {
    icon: Bot,
    title: "Свой автопостинг",
    text: "Собрал аналог SMMplanner — 3 аккаунта, −10 часов в неделю ручной работы.",
  },
  {
    icon: Layers,
    title: "Автогенерация контента",
    text: "Парсинг конкурентов + семантическое ядро → 40 статей без копирайтеров.",
  },
  {
    icon: TrendingUp,
    title: "SEO + SMM + автоматизация",
    text: "Связка трафика, контента и интеграций (n8n, CRM/1С) в единую систему.",
  },
];

/* ---------- page ---------- */

export default function Page() {
  return (
    <div className="relative flex flex-1 flex-col overflow-x-clip">
      <Grain />

      {/* Header */}
      <header className="relative bg-primary text-primary-foreground">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgb(123 156 255 / 0.14), transparent 42%, rgb(123 156 255 / 0.10))",
          }}
        />
        <div className="relative mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold tracking-tight">PASTILA</span>
            <span className="text-sm font-medium text-primary-foreground/60">
              · контент-система
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium sm:block">
              План первых 90 дней
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border bg-background">
          <GridLines />
          <Glow className="right-[-8%] top-[-20%] size-[560px]" />
          <Glow
            className="left-[-10%] bottom-[-40%] size-[480px]"
            color="rgb(9 23 43 / 0.16)"
          />

          <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 md:py-24 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div className="flex flex-col gap-5">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                План первых 90 дней
              </span>
              <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight md:text-5xl">
                Из разрозненных соцсетей —{" "}
                <span className="bg-gradient-to-r from-accent to-[#5a7fe0] bg-clip-text text-transparent">
                  в единую контентную систему
                </span>
              </h1>
              <p className="max-w-[55ch] text-base leading-relaxed text-muted-foreground md:text-lg">
                Один источник контента → десятки форматов и площадок → сквозная
                аналитика: контент → переход → заявка.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://t.me/nikeli33"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-11 rounded-full px-6 text-sm shadow-[0_8px_30px_rgb(123_156_255/0.35)]",
                  )}
                >
                  Обсудить в Telegram
                  <ArrowUpRight data-icon="inline-end" />
                </a>
                <a
                  href="https://nexusbots.ru"
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 rounded-full border-primary/30 px-6 text-sm",
                  )}
                >
                  Портфолио — nexusbots.ru
                </a>
              </div>
            </div>

            {/* Scorecard */}
            <div className="relative flex flex-col gap-3">
              {scorecard.map((s) => (
                <div
                  key={s.value}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card/70 px-5 py-4 backdrop-blur-sm"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(120deg, rgb(123 156 255 / 0.12), transparent 60%)",
                    }}
                  />
                  <div className="relative flex items-baseline gap-4">
                    <span className="bg-gradient-to-br from-accent to-primary bg-clip-text text-3xl font-extrabold text-transparent">
                      {s.value}
                    </span>
                    <span className="text-sm text-muted-foreground">{s.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pipeline */}
        <section className="relative overflow-hidden bg-secondary/40 py-16 md:py-20">
          <Glow className="left-[50%] top-[-30%] size-[460px] -translate-x-1/2" />
          <div className="relative mx-auto w-full max-w-6xl px-5">
            <div className="mb-10 flex flex-col gap-3">
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                Механика системы
              </h2>
              <p className="max-w-[60ch] text-muted-foreground">
                Один исходный материал проходит четыре шага — от источника до
                измеримого результата.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-0">
              {pipeline.map((step, i) => (
                <div
                  key={step.title}
                  className="flex flex-1 flex-col items-stretch gap-3 lg:flex-row lg:items-stretch"
                >
                  <div className="relative flex-1 overflow-hidden rounded-2xl border border-border bg-card p-5">
                    <div
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent to-primary"
                    />
                    <div className="flex flex-col gap-3 pt-1.5">
                      <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-primary text-primary-foreground">
                        <step.icon className="size-5" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                        Шаг {i + 1}
                      </span>
                      <h3 className="text-lg font-bold">{step.title}</h3>
                      <ul className="flex flex-col gap-1.5">
                        {step.items.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2 text-sm text-muted-foreground"
                          >
                            <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {i < pipeline.length - 1 && (
                    <div className="flex shrink-0 items-center justify-center text-accent lg:px-1.5">
                      <ArrowRight className="size-5 rotate-90 lg:rotate-0" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Phases */}
        <section className="bg-background py-16 md:py-20">
          <div className="mx-auto w-full max-w-6xl px-5">
            <div className="mb-10 flex flex-col gap-3">
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                Три фазы запуска
              </h2>
              <p className="max-w-[60ch] text-muted-foreground">
                Не «постим больше», а выстраиваем процесс, который набирает
                охват и приводит лидов на оптовый сайт.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {phases.map((phase) => (
                <div
                  key={phase.num}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_50px_rgb(9_23_43/0.12)]"
                >
                  <div
                    aria-hidden
                    className="h-1 w-full bg-gradient-to-r from-accent via-accent/60 to-primary/20"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-3 -top-6 text-[7rem] font-extrabold leading-none text-foreground/[0.04] transition-colors group-hover:text-accent/[0.08]"
                  >
                    {phase.num}
                  </span>

                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-col gap-2">
                        <Badge
                          variant="secondary"
                          className="w-fit rounded-full text-accent-foreground"
                        >
                          {phase.period}
                        </Badge>
                        <h3 className="text-xl font-bold">{phase.title}</h3>
                      </div>
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-accent">
                        <phase.icon className="size-5" />
                      </div>
                    </div>

                    <ul className="flex flex-col gap-2.5">
                      {phase.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-sm leading-relaxed"
                        >
                          <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Outcomes */}
        <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground md:py-20">
          <DotGrid className="opacity-60" />
          <Glow
            className="right-[-10%] top-[-40%] size-[520px]"
            color="rgb(123 156 255 / 0.30)"
          />
          <div className="relative mx-auto w-full max-w-6xl px-5">
            <h2 className="mb-10 text-3xl font-extrabold tracking-tight md:text-4xl">
              Результат через 90 дней
            </h2>
            <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {outcomes.map((o) => (
                <div
                  key={o}
                  className="flex items-start gap-3 border-t border-white/15 pt-5"
                >
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/20">
                    <Check className="size-4 text-accent" />
                  </span>
                  <p className="text-base leading-relaxed text-primary-foreground/90">
                    {o}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why me */}
        <section className="relative overflow-hidden bg-background py-16 md:py-20">
          <Glow className="right-[-6%] bottom-[-30%] size-[420px]" />
          <div className="relative mx-auto w-full max-w-6xl px-5">
            <div className="mb-10 flex flex-col gap-3">
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                Почему это получится
              </h2>
              <p className="max-w-[60ch] text-muted-foreground">
                Не пользуюсь готовыми сервисами — строю систему сам, под задачи
                компании.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {whyMe.map((w, i) => (
                <div
                  key={w.title}
                  className={cn(
                    "group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgb(9_23_43/0.12)]",
                    i === 1 ? "bg-card" : "bg-secondary/50",
                  )}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-gradient-to-br from-accent/20 to-transparent opacity-0 blur-2xl transition-opacity group-hover:opacity-100"
                  />
                  <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-primary text-primary-foreground shadow-[0_8px_20px_rgb(123_156_255/0.35)]">
                    <w.icon className="size-5" />
                  </div>
                  <h3 className="text-lg font-bold">{w.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {w.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-white/10 bg-primary text-primary-foreground">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent, rgb(123 156 255 / 0.10), transparent)",
          }}
        />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold">Николай Акулинин</span>
            <span className="text-sm text-primary-foreground/60">
              маркетинг-инженер · автоматизация контента и SEO
            </span>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a href="https://t.me/nikeli33" className="hover:text-accent">
              t.me/nikeli33
            </a>
            <a
              href="https://nexusbots.ru"
              className="hover:text-accent"
              target="_blank"
              rel="noreferrer"
            >
              nexusbots.ru
            </a>
            <a
              href="mailto:nexusbots.studio@gmail.com"
              className="hover:text-accent"
            >
              nexusbots.studio@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
