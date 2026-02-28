"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/navbar";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const quickQuestions = [
  "我持新加坡PR，申请新西兰访客签证需要哪些材料？",
  "新西兰工作签证需要雇主担保吗？",
  "学生签证申请需要多长时间？",
  "居民签证积分如何计算？",
];

const mockResponses: Record<string, string> = {
  default: `感谢您的提问！作为新西兰签证 AI 助手，我可以为您提供以下信息：

**关于您的问题**，根据新西兰移民局（Immigration New Zealand）的最新规定：

1. 申请条件因签证类型不同而有所差异
2. 新加坡居民通常需要提供有效护照、财务证明和行程计划
3. 处理时间一般为 5-15 个工作日

**建议下一步：**
- 确认您的具体签证类型
- 准备相关支持文件
- 如有复杂情况，建议预约我们的持牌顾问

需要了解更多具体信息吗？`,
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "你好！我是新西兰签证 AI 助手 🇳🇿\n\n我可以回答关于新西兰各类签证的问题，包括访客签证、工作签证、学生签证和居民签证。请问有什么可以帮到你？",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [freeCount] = useState(3);
  const [usedCount, setUsedCount] = useState(0);

  const sendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMsg: Message = { role: "user", content };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    await new Promise((r) => setTimeout(r, 1200));

    const reply: Message = {
      role: "assistant",
      content: mockResponses.default,
    };
    setMessages((prev) => [...prev, reply]);
    setUsedCount((c) => c + 1);
    setIsLoading(false);
  };

  const remaining = freeCount - usedCount;

  return (
    <div className="min-h-screen hero-gradient flex flex-col">
      <Navbar />

      <div className="flex flex-1 pt-16 max-w-6xl mx-auto w-full px-4 gap-6 py-6">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 shrink-0 gap-4">
          <Card className="bg-white/4 border-white/8 p-4">
            <div className="text-xs text-white/40 mb-3 uppercase tracking-wider">使用情况</div>
            {remaining > 0 ? (
              <>
                <div className="text-2xl font-bold text-white mb-1">{remaining}</div>
                <div className="text-xs text-white/40">免费次数剩余</div>
                <div className="mt-3 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full transition-all"
                    style={{ width: `${(remaining / freeCount) * 100}%` }}
                  />
                </div>
              </>
            ) : (
              <div className="text-center">
                <div className="text-xs text-white/40 mb-3">免费次数已用完</div>
                <Link href="/pricing">
                  <Button size="sm" className="w-full bg-red-600 hover:bg-red-500 text-white text-xs">
                    升级订阅
                  </Button>
                </Link>
              </div>
            )}
          </Card>

          <Card className="bg-white/4 border-white/8 p-4">
            <div className="text-xs text-white/40 mb-3 uppercase tracking-wider">快速提问</div>
            <div className="space-y-2">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="w-full text-left text-xs text-white/55 hover:text-white/80 bg-white/3 hover:bg-white/6 rounded-lg p-2.5 transition-all leading-relaxed"
                >
                  {q}
                </button>
              ))}
            </div>
          </Card>

          <Card className="bg-red-600/10 border-red-500/20 p-4">
            <div className="text-sm font-semibold text-white mb-2">需要专业建议？</div>
            <div className="text-xs text-white/50 mb-3">预约持牌顾问，一对一深度咨询</div>
            <Link href="/consult">
              <Button size="sm" className="w-full bg-red-600 hover:bg-red-500 text-white text-xs">
                预约顾问 →
              </Button>
            </Link>
          </Card>
        </aside>

        {/* Chat area */}
        <div className="flex-1 flex flex-col min-h-0">
          {/* Free trial banner */}
          {remaining > 0 && remaining <= 2 && (
            <div className="mb-4 flex items-center justify-between bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-2.5">
              <span className="text-sm text-amber-300">还剩 {remaining} 次免费问答</span>
              <Link href="/pricing">
                <Button size="sm" className="bg-amber-500 hover:bg-amber-400 text-black text-xs h-7">
                  升级
                </Button>
              </Link>
            </div>
          )}

          {/* Messages */}
          <Card className="flex-1 bg-white/3 border-white/8 p-4 overflow-y-auto mb-4 space-y-4 min-h-[500px]">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-600 to-red-400 flex items-center justify-center text-white text-xs shrink-0 mt-1">
                    AI
                  </div>
                )}
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-red-600 text-white rounded-tr-sm"
                      : "bg-white/6 text-white/85 rounded-tl-sm border border-white/8"
                  }`}
                >
                  {msg.content}
                </div>
                {msg.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white text-xs shrink-0 mt-1">
                    你
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-600 to-red-400 flex items-center justify-center text-white text-xs shrink-0">
                  AI
                </div>
                <div className="bg-white/6 border border-white/8 rounded-2xl rounded-tl-sm px-4 py-3">
                  <div className="flex gap-1.5 items-center h-4">
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
          </Card>

          {/* Input */}
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
                placeholder={remaining > 0 ? "输入你的签证问题..." : "请升级订阅后继续提问"}
                disabled={remaining <= 0}
                className="w-full bg-white/6 border border-white/12 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-red-500/50 focus:bg-white/8 transition-all disabled:opacity-40"
              />
            </div>
            <Button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isLoading || remaining <= 0}
              className="bg-red-600 hover:bg-red-500 text-white px-5 rounded-xl disabled:opacity-40"
            >
              发送
            </Button>
          </div>

          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-white/25">AI 回答仅供参考，不构成法律建议</p>
            <div className="flex gap-2">
              <Badge className="text-xs bg-white/5 text-white/30 border-white/10">访客签证</Badge>
              <Badge className="text-xs bg-white/5 text-white/30 border-white/10">工作签证</Badge>
              <Badge className="text-xs bg-white/5 text-white/30 border-white/10">学生签证</Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
