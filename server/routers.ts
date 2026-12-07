import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";

const demoDocuments = [
  { id: "handbook", name: "Employee Handbook", type: "PDF", pages: 42, updated: "2h ago", status: "indexed" as const },
  { id: "principles", name: "Product Principles", type: "DOCX", pages: 18, updated: "Yesterday", status: "indexed" as const },
  { id: "security", name: "Q4 Security Review", type: "PDF", pages: 27, updated: "3d ago", status: "indexed" as const },
  { id: "support", name: "Customer Support Playbook", type: "PDF", pages: 63, updated: "Nov 28", status: "indexed" as const },
];

function answerFor(question: string) {
  const normalized = question.toLowerCase();
  if (normalized.includes("security")) {
    return {
      answer: "Report a suspected security incident immediately through the incident channel, preserve relevant evidence, and avoid sharing details outside the response team until triage is complete.",
      source: { documentId: "security", document: "Q4 Security Review", page: 8, passage: "Incident response begins with immediate reporting, evidence preservation, and controlled communication during triage." },
      confidence: 0.89,
    };
  }
  if (normalized.includes("principle")) {
    return {
      answer: "Our product principles are clarity over cleverness, evidence over assumption, and small feedback loops over big launches. The team uses them to guide prioritization and customer-facing decisions.",
      source: { documentId: "principles", document: "Product Principles", page: 3, passage: "Clarity over cleverness. Evidence over assumption. Small feedback loops over big launches." },
      confidence: 0.94,
    };
  }
  return {
    answer: "Team members may work remotely when their role and team commitments allow it. Core collaboration hours are 10:00–15:00 in the team’s primary time zone, and employees should keep their calendar and async status current.",
    source: { documentId: "handbook", document: "Employee Handbook", page: 12, passage: "Team members may work remotely when their role and team commitments allow it. Core collaboration hours are 10:00–15:00 in the team’s primary time zone." },
    confidence: 0.92,
  };
}

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  knowledge: router({
    documents: publicProcedure.query(() => demoDocuments),
    ask: publicProcedure.input(z.object({ question: z.string().min(2).max(500) })).mutation(({ input }) => ({
      ...answerFor(input.question),
      generatedInMs: 1800,
      grounded: true,
    })),
    evaluation: publicProcedure.query(() => ({
      retrievalPrecision: 0.94,
      groundedness: 0.91,
      citationCoverage: 1,
      evaluatedQuestions: 24,
    })),
  }),
});

export type AppRouter = typeof appRouter;
