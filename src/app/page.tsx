import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Navbar } from "@/components/navbar";

const features = [
  {
    icon: "⚡",
    title: "AI 即时回答",
    desc: "7×24小时随时提问，覆盖所有新西兰签证类型，秒级回答。",
  },
  {
    icon: "👨‍💼",
    title: "持牌移民顾问",
    desc: "复杂案例交由持牌移民顾问一对一跟进，专业可靠。",
  },
  {
    icon: "🇸🇬",
    title: "新加坡专属",
    desc: "专为新加坡居民设计，了解本地情况与申请痛点。",
  },
  {
    icon: "🌐",
    title: "中英双语",
    desc: "全程中英双语服务，沟通无障碍。",
  },
];

const visaTypes = [
  { name: "访客签证", nameEn: "Visitor Visa", price: "$600", color: "from-red-500/20 to-red-600/5" },
  { name: "学生签证", nameEn: "Student Visa", price: "$1,000", color: "from-purple-500/20 to-purple-600/5" },
  { name: "工作签证", nameEn: "Work Visa", price: "$3,000", color: "from-indigo-500/20 to-indigo-600/5" },
  { name: "居民签证", nameEn: "Resident Visa", price: "$6,000", color: "from-violet-500/20 to-violet-600/5" },
];

const stats = [
  { value: "500+", label: "成功案例" },
  { value: "4.9★", label: "用户评分" },
  { value: "24h", label: "顾问响应" },
  { value: "100%", label: "持牌顾问" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen hero-gradient">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 text-center relative overflow-hidden">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          <Badge className="mb-6 bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20">
            🇳🇿 新加坡 → 新西兰移民咨询平台
          </Badge>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-white">
            AI 驱动的{" "}
            <span className="gradient-text">新西兰签证</span>
            <br />
            咨询助手
          </h1>

          <p className="text-xl text-white/50 mb-10 max-w-2xl mx-auto leading-relaxed">
            从新加坡出发，智能规划你的新西兰移民之路。
            <br />
            AI 即时问答 + 持牌顾问一对一跟进。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/chat">
              <Button size="lg" className="bg-red-600 hover:bg-red-500 text-white px-8 py-6 text-lg glow-red">
                免费开始咨询 →
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="border-white/15 text-white/70 hover:text-white hover:bg-white/5 px-8 py-6 text-lg">
                查看定价方案
              </Button>
            </Link>
          </div>

          <p className="mt-4 text-sm text-white/30">免费试用 3 次 · 无需信用卡</p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-white/8">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.value}>
              <div className="text-3xl font-bold gradient-text">{s.value}</div>
              <div className="text-sm text-white/40 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">为什么选择我们</h2>
            <p className="text-white/40">专业、高效、透明</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <Card key={f.title} className="bg-white/4 border-white/8 p-6 hover:bg-white/6 hover:border-white/15 transition-all">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Visa Types Preview */}
      <section className="py-20 px-4 bg-white/2">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">签证类型覆盖</h2>
            <p className="text-white/40">全类型新西兰签证咨询服务</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {visaTypes.map((v) => (
              <Card key={v.name} className={`bg-gradient-to-br ${v.color} border-white/8 p-6 text-center hover:border-white/20 transition-all cursor-pointer`}>
                <div className="font-semibold text-white mb-1">{v.name}</div>
                <div className="text-xs text-white/40 mb-3">{v.nameEn}</div>
                <div className="text-sm font-mono text-red-400">{v.price} USD</div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link href="/pricing">
              <Button variant="outline" className="border-white/15 text-white/60 hover:text-white hover:bg-white/5">
                查看完整定价 →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl blur-xl" />
            <Card className="relative bg-white/4 border-white/10 p-12">
              <h2 className="text-3xl font-bold text-white mb-4">准备好开始了吗？</h2>
              <p className="text-white/45 mb-8">免费试用 AI 问答，有需要再升级到人工顾问</p>
              <Link href="/chat">
                <Button size="lg" className="bg-red-600 hover:bg-red-500 text-white px-10 py-6 text-lg">
                  立即免费咨询
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/8 py-8 px-4 text-center text-white/30 text-sm">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>© 2025 NZVisa.ai · 新加坡新西兰移民咨询</div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white/60 transition-colors">隐私政策</Link>
            <Link href="/terms" className="hover:text-white/60 transition-colors">服务条款</Link>
            <Link href="/contact" className="hover:text-white/60 transition-colors">联系我们</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
