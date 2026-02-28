import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Navbar } from "@/components/navbar";

const aiPlans = [
  {
    name: "Basic",
    price: "SGD 19",
    period: "/月",
    desc: "适合刚开始了解新西兰签证的用户",
    features: ["无限 AI 问答", "覆盖所有签证类型", "中英双语回答", "对话历史保存 7 天"],
    cta: "开始免费试用",
    highlight: false,
  },
  {
    name: "Pro",
    price: "SGD 39",
    period: "/月",
    desc: "适合正在认真准备申请的用户",
    features: ["所有 Basic 功能", "无限对话历史", "对话记录导出 PDF", "优先排队人工咨询", "专属签证进度追踪"],
    cta: "升级到 Pro",
    highlight: true,
  },
];

const visaConsult = [
  {
    name: "访客签证",
    nameEn: "Visitor Visa",
    price: "$600",
    currency: "USD",
    desc: "探亲、旅游、短期访问",
    includes: ["资质评估", "文件清单", "申请策略建议", "顾问全程跟进"],
    color: "from-red-500/15 to-transparent",
    border: "border-red-500/20",
  },
  {
    name: "学生签证",
    nameEn: "Student Visa",
    price: "$1,000",
    currency: "USD",
    desc: "新西兰院校留学申请",
    includes: ["院校选择建议", "资质评估", "文件准备", "递交跟进"],
    color: "from-purple-500/15 to-transparent",
    border: "border-purple-500/20",
  },
  {
    name: "工作签证",
    nameEn: "Work Visa",
    price: "$3,000",
    currency: "USD",
    desc: "技能移民、雇主担保",
    includes: ["雇主担保评估", "技能认证指导", "完整文件准备", "全程递交支持"],
    color: "from-indigo-500/15 to-transparent",
    border: "border-indigo-500/20",
  },
  {
    name: "居民签证",
    nameEn: "Resident Visa",
    price: "$6,000",
    currency: "USD",
    desc: "永久居留申请",
    includes: ["移民路径规划", "积分评估", "完整材料准备", "优先处理支持"],
    color: "from-violet-500/15 to-transparent",
    border: "border-violet-500/20",
  },
  {
    name: "商业/投资签证",
    nameEn: "Business / Investor Visa",
    price: "$30,000",
    currency: "USD",
    desc: "企业家与投资者移民",
    includes: ["高级顾问专属服务", "商业计划审核", "资金证明规划", "全程 VIP 跟进"],
    color: "from-amber-500/15 to-transparent",
    border: "border-amber-500/20",
  },
];

const timeConsult = [
  { duration: "15 分钟", price: "$100", desc: "快速答疑，适合单一问题" },
  { duration: "30 分钟", price: "$200", desc: "深入了解，适合评估资质" },
  { duration: "45 分钟", price: "$300", desc: "全面分析，适合规划路径" },
  { duration: "60 分钟", price: "$400", desc: "完整咨询，适合复杂案例" },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen hero-gradient">
      <Navbar />

      <div className="pt-28 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-purple-500/10 text-purple-400 border-purple-500/20">
              透明定价
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              选择适合你的<span className="gradient-text">方案</span>
            </h1>
            <p className="text-white/45 text-lg">从免费 AI 问答开始，按需升级到专业顾问服务</p>
          </div>

          {/* AI Subscription */}
          <section className="mb-20">
            <h2 className="text-2xl font-bold text-white mb-2">AI 订阅</h2>
            <p className="text-white/40 mb-8">无限次 AI 问答，随时随地获取签证建议</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
              {aiPlans.map((plan) => (
                <Card
                  key={plan.name}
                  className={`p-8 border transition-all ${
                    plan.highlight
                      ? "bg-red-600/10 border-red-500/40 glow-red"
                      : "bg-white/4 border-white/8 hover:border-white/15"
                  }`}
                >
                  {plan.highlight && (
                    <Badge className="mb-4 bg-red-500/20 text-red-300 border-red-500/30">推荐</Badge>
                  )}
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-white">{plan.price}</span>
                    <span className="text-white/40">{plan.period}</span>
                  </div>
                  <div className="font-semibold text-white mb-1">{plan.name}</div>
                  <div className="text-sm text-white/40 mb-6">{plan.desc}</div>
                  <ul className="space-y-2 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-white/65">
                        <span className="text-red-400">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${plan.highlight ? "bg-red-600 hover:bg-red-500 text-white" : "bg-white/8 hover:bg-white/12 text-white border border-white/10"}`}
                  >
                    {plan.cta}
                  </Button>
                </Card>
              ))}
            </div>
          </section>

          {/* Human Consultation */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-2">人工顾问咨询</h2>
            <p className="text-white/40 mb-8">持牌移民顾问，两种收费方式灵活选择</p>

            <Tabs defaultValue="visa-type" className="w-full">
              <TabsList className="bg-white/5 border border-white/10 mb-8">
                <TabsTrigger value="visa-type" className="data-[state=active]:bg-red-600 data-[state=active]:text-white text-white/50">
                  按签证类型（全程服务）
                </TabsTrigger>
                <TabsTrigger value="time" className="data-[state=active]:bg-red-600 data-[state=active]:text-white text-white/50">
                  按时长（灵活咨询）
                </TabsTrigger>
              </TabsList>

              <TabsContent value="visa-type">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {visaConsult.map((v) => (
                    <Card
                      key={v.name}
                      className={`bg-gradient-to-br ${v.color} ${v.border} border p-6 hover:border-opacity-40 transition-all`}
                    >
                      <div className="font-semibold text-white text-lg mb-1">{v.name}</div>
                      <div className="text-xs text-white/40 mb-1">{v.nameEn}</div>
                      <div className="text-sm text-white/50 mb-4">{v.desc}</div>
                      <div className="text-2xl font-bold text-white mb-1">
                        {v.price}
                        <span className="text-sm font-normal text-white/40 ml-1">{v.currency}</span>
                      </div>
                      <div className="text-xs text-white/30 mb-5">一次性服务费</div>
                      <ul className="space-y-1.5 mb-6">
                        {v.includes.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-xs text-white/55">
                            <span className="text-green-400">✓</span> {item}
                          </li>
                        ))}
                      </ul>
                      <Link href="/consult">
                        <Button className="w-full bg-white/8 hover:bg-white/12 text-white border border-white/10 text-sm">
                          预约咨询
                        </Button>
                      </Link>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="time">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                  {timeConsult.map((t) => (
                    <Card key={t.duration} className="bg-white/4 border-white/8 p-6 text-center hover:bg-white/6 hover:border-white/15 transition-all">
                      <div className="text-3xl font-bold text-white mb-1">{t.price}</div>
                      <div className="text-xs text-white/30 mb-4">USD</div>
                      <div className="text-lg font-semibold gradient-text mb-2">{t.duration}</div>
                      <div className="text-xs text-white/45 mb-6">{t.desc}</div>
                      <Link href="/consult">
                        <Button className="w-full bg-red-600/20 hover:bg-red-600/40 text-red-300 border border-red-500/20 text-sm">
                          立即预约
                        </Button>
                      </Link>
                    </Card>
                  ))}
                </div>
                <p className="text-sm text-white/30 mt-4">* 按时长咨询不包含文件准备和递交服务</p>
              </TabsContent>
            </Tabs>
          </section>

          {/* FAQ teaser */}
          <section className="mt-20 text-center">
            <Card className="bg-white/3 border-white/8 p-8 inline-block">
              <p className="text-white/50 mb-3">不确定选哪个方案？</p>
              <Link href="/chat">
                <Button className="bg-red-600 hover:bg-red-500 text-white">
                  先免费咨询 AI →
                </Button>
              </Link>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
