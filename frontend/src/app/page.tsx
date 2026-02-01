"use client";

import { useState } from "react";
import { FraudCheckForm } from "@/components/FraudCheckForm";
import { FraudCheckResult } from "@/components/FraudCheckResult";
import { FraudCheckResponse } from "@/lib/api";

export default function Home() {
  const [result, setResult] = useState<FraudCheckResponse | null>(null);

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-slate-900 dark:text-slate-100">
            Credit Card Fraud Detection
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Real-time transaction analysis powered by advanced risk evaluation algorithms.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-1">
          {/* If we want side-by-side, we can use lg:grid-cols-2. But form result usually flows better top-down for this use case. */}
          <FraudCheckForm onResult={setResult} />

          <div className="min-h-[200px]">
            <FraudCheckResult result={result} />
          </div>
        </div>
      </div>
    </main>
  );
}
