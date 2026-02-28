"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Navbar } from "@/components/navbar";

const visaOptions = [
  { id: "visitor", name: "访客签证", price: "$600 USD" },
  { id: "student", name: "学生签证", price: "$1,000 USD" },
  { id: "work", name: "工作签证", price: "$3,000 USD" },
  { id: "resident", name: "居民签证", price: "$6,000 USD" },
  { id: "business", name: "商业/投资签证", price: "$30,000 USD" },
];

const timeOptions = [
  { id: "15", duration: "15 分钟", price: "$100 USD", desc: "快速答疑" },
  { id: "30", duration: "30 分钟", price: "$200 USD", desc: "深入分析" },
  { id: "45", duration: "45 分钟", price: "$300 USD", desc: "全面规划" },
  { id: "60", duration: "60 分钟", price: "$400 USD", desc: "完整咨询" },
];

type Step = 1 | 2 | 3;

export default function ConsultPage() {
  const [step, setStep] = useState<Step>(1);
  const [consultType, setConsultType] = useState<"visa" | "time">("visa");
  const [selectedVisa, setSelectedVisa] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [background, setBackground] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedOption =
    consultType === "visa"
      ? visaOptions.find((v) => v.id === selectedVisa)
      : timeOptions.find((t) => t.id === selectedTime);

  const canProceedStep1 = consultType === "visa" ? !!selectedVisa : !!selectedTime;

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen hero-gradient">
        <Navbar />
        <div className="pt-32 pb-20 px-4 text-center">
          <div className="max-w-md mx-auto">
            <div className="text-6xl mb-6">✅</div>
            <h1 className="text-3xl font-bold text-white mb-4">预约成功！</h1>
            <p className="text-white/50 mb-2">我们已收到您的咨询申请</p>
            <p className="text-white/50 mb-8">顾问将在 <span className="text-white">24小时内</span> 通过邮件联系您确认时间</p>
            <Card className="bg-white/4 border-white/8 p-6 text-left mb-6">
              <div className="text-xs text-white/30 uppercase tracking-wider mb-3">预约详情</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/50">咨询类型</span>
                  <span className="text-white">{selectedOption?.name || selectedOption?.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/50">费用</span>
                  <span className="text-white font-mono">{selectedOption?.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/50">状态</span>
                  <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30">等待确认</Badge>
                </div>
              </div>
            </Card>
            <Link href="/chat">
              <Button className="bg-red-600 hover:bg-red-500 text-white">
                继续 AI 问答 →
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen hero-gradient">
      <Navbar />

      <div className="pt-28 pb-20 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-green-500/10 text-green-400 border-green-500/20">
              持牌移民顾问
            </Badge>
            <h1 className="text-4xl font-bold text-white mb-3">预约人工咨询</h1>
            <p className="text-white/45">专业持牌顾问，一对一为您解答</p>
          </div>

          {/* Progress */}
          <div className="flex items-center justify-center gap-3 mb-10">
            {([1, 2, 3] as Step[]).map((s) => (
              <div key={s} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                  step >= s ? "bg-red-600 text-white" : "bg-white/10 text-white/30"
                }`}>
                  {s}
                </div>
                {s < 3 && <div className={`w-12 h-0.5 rounded-full ${step > s ? "bg-red-600" : "bg-white/10"}`} />}
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-16 mb-10 text-xs text-white/35">
            <span className={step >= 1 ? "text-white/70" : ""}>选择服务</span>
            <span className={step >= 2 ? "text-white/70" : ""}>描述情况</span>
            <span className={step >= 3 ? "text-white/70" : ""}>确认付款</span>
          </div>

          {/* Step 1 */}
          {step === 1 && (
            <div>
              <Tabs value={consultType} onValueChange={(v) => setConsultType(v as "visa" | "time")}>
                <TabsList className="bg-white/5 border border-white/10 w-full mb-6">
                  <TabsTrigger value="visa" className="flex-1 data-[state=active]:bg-red-600 data-[state=active]:text-white text-white/50">
                    按签证类型
                  </TabsTrigger>
                  <TabsTrigger value="time" className="flex-1 data-[state=active]:bg-red-600 data-[state=active]:text-white text-white/50">
                    按时长
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="visa" className="space-y-3">
                  {visaOptions.map((v) => (
                    <Card
                      key={v.id}
                      onClick={() => setSelectedVisa(v.id)}
                      className={`flex items-center justify-between p-4 cursor-pointer transition-all ${
                        selectedVisa === v.id
                          ? "bg-red-600/15 border-red-500/40"
                          : "bg-white/4 border-white/8 hover:bg-white/6 hover:border-white/15"
                      }`}
                    >
                      <span className="font-medium text-white">{v.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-mono text-white/50">{v.price}</span>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                          selectedVisa === v.id ? "border-red-500 bg-red-500" : "border-white/20"
                        }`}>
                          {selectedVisa === v.id && <div className="w-2 h-2 rounded-full bg-white" />}
                        </div>
                      </div>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="time" className="grid grid-cols-2 gap-4">
                  {timeOptions.map((t) => (
                    <Card
                      key={t.id}
                      onClick={() => setSelectedTime(t.id)}
                      className={`p-5 text-center cursor-pointer transition-all ${
                        selectedTime === t.id
                          ? "bg-red-600/15 border-red-500/40"
                          : "bg-white/4 border-white/8 hover:bg-white/6 hover:border-white/15"
                      }`}
                    >
                      <div className="text-2xl font-bold text-white mb-1">{t.price}</div>
                      <div className="text-xs text-white/30 mb-2">USD</div>
                      <div className="font-semibold gradient-text mb-1">{t.duration}</div>
                      <div className="text-xs text-white/45">{t.desc}</div>
                    </Card>
                  ))}
                </TabsContent>
              </Tabs>

              <Button
                onClick={() => setStep(2)}
                disabled={!canProceedStep1}
                className="w-full mt-6 bg-red-600 hover:bg-red-500 text-white py-6 disabled:opacity-40"
              >
                下一步 →
              </Button>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div>
              <Card className="bg-white/4 border-white/8 p-4 mb-6 flex items-center justify-between">
                <div>
                  <div className="text-xs text-white/40 mb-1">已选择</div>
                  <div className="font-semibold text-white">
                    {selectedOption && ("name" in selectedOption ? selectedOption.name : selectedOption.duration)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-white">{selectedOption?.price}</div>
                  <button onClick={() => setStep(1)} className="text-xs text-red-400 hover:text-red-300">修改</button>
                </div>
              </Card>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-white/60 mb-2">您的签证情况 <span className="text-red-400">*</span></label>
                  <textarea
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                    placeholder="请简述您的情况，例如：目前签证状态、想申请的签证类型、主要疑问等..."
                    rows={5}
                    className="w-full bg-white/6 border border-white/12 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-red-500/50 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">联系邮箱 <span className="text-red-400">*</span></label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full bg-white/6 border border-white/12 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-red-500/50"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button
                  onClick={() => setStep(1)}
                  variant="outline"
                  className="flex-1 border-white/15 text-white/60 hover:text-white hover:bg-white/5 py-6"
                >
                  ← 返回
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  disabled={!background.trim()}
                  className="flex-1 bg-red-600 hover:bg-red-500 text-white py-6 disabled:opacity-40"
                >
                  下一步 →
                </Button>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div>
              <Card className="bg-white/4 border-white/8 p-6 mb-6">
                <div className="text-sm text-white/40 uppercase tracking-wider mb-4">订单确认</div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/50">服务类型</span>
                    <span className="text-white">
                      {selectedOption && ("name" in selectedOption ? selectedOption.name : selectedOption.duration + " 咨询")}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/50">计费方式</span>
                    <span className="text-white">{consultType === "visa" ? "按签证类型（一次性）" : "按时长"}</span>
                  </div>
                  <div className="border-t border-white/8 pt-3 flex justify-between">
                    <span className="font-semibold text-white">合计</span>
                    <span className="font-bold text-xl text-white font-mono">{selectedOption?.price}</span>
                  </div>
                </div>
              </Card>

              <Card className="bg-white/3 border-white/8 p-4 mb-6 text-xs text-white/40 leading-relaxed">
                付款完成后，我们的顾问将在 <span className="text-white/70">24小时内</span> 通过邮件联系您安排具体咨询时间。
                如有特殊情况无法提供服务，将全额退款。
              </Card>

              <div className="flex gap-3">
                <Button
                  onClick={() => setStep(2)}
                  variant="outline"
                  className="flex-1 border-white/15 text-white/60 hover:text-white hover:bg-white/5 py-6"
                >
                  ← 返回
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="flex-1 bg-red-600 hover:bg-red-500 text-white py-6 text-base font-semibold"
                >
                  前往付款 →
                </Button>
              </div>
              <p className="text-center text-xs text-white/25 mt-3">由 Stripe 安全处理支付</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
