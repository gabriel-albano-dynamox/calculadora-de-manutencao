import { createContext, useContext, useState, ReactNode } from "react";

export type ClientData = {
  empresa: string;
  data: string;
};

type Answers = Record<string, number>; // questionId -> points

type Ctx = {
  client: ClientData | null;
  setClient: (c: ClientData) => void;
  answers: Answers;
  setAnswer: (qid: string, pts: number) => void;
  clearAnswer: (qid: string) => void;
  reset: () => void;
};

const MaturityCtx = createContext<Ctx | null>(null);

export function MaturityProvider({ children }: { children: ReactNode }) {
  const [client, setClient] = useState<ClientData | null>(null);
  const [answers, setAnswers] = useState<Answers>({});

  const setAnswer = (qid: string, pts: number) =>
    setAnswers((p) => ({ ...p, [qid]: pts }));

  const clearAnswer = (qid: string) =>
    setAnswers((p) => {
      const { [qid]: _, ...rest } = p;
      return rest;
    });

  const reset = () => {
    setClient(null);
    setAnswers({});
  };

  return (
    <MaturityCtx.Provider value={{ client, setClient, answers, setAnswer, clearAnswer, reset }}>
      {children}
    </MaturityCtx.Provider>
  );
}

export function useMaturity() {
  const ctx = useContext(MaturityCtx);
  if (!ctx) throw new Error("useMaturity must be used within MaturityProvider");
  return ctx;
}
