import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FraudCheckResponse, FraudVerdict } from "@/lib/api";
import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

interface FraudCheckResultProps {
    result: FraudCheckResponse | null;
}

export function FraudCheckResult({ result }: FraudCheckResultProps) {
    if (!result) return null;

    const getVerdictVariant = (verdict: FraudVerdict) => {
        switch (verdict) {
            case FraudVerdict.APPROVE:
                return "success";
            case FraudVerdict.REJECT:
                return "destructive";
            case FraudVerdict.MANUAL_REVIEW:
                return "warning";
            default:
                return "default";
        }
    };

    const getVerdictIcon = (verdict: FraudVerdict) => {
        switch (verdict) {
            case FraudVerdict.APPROVE:
                return <CheckCircle2 className="h-6 w-6 text-green-500" />;
            case FraudVerdict.REJECT:
                return <XCircle className="h-6 w-6 text-red-500" />;
            case FraudVerdict.MANUAL_REVIEW:
                return <AlertTriangle className="h-6 w-6 text-yellow-500" />;
            default:
                return null;
        }
    };

    const isSafe = result.verdict === FraudVerdict.APPROVE;

    return (
        <div className="w-full max-w-lg mx-auto mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className={`border-l-4 ${isSafe ? "border-l-green-500" : "border-l-red-500"} shadow-lg`}>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-xl">Analysis Result</CardTitle>
                        {getVerdictIcon(result.verdict)}
                    </div>
                    <CardDescription>
                        Transaction Risk Assessment
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <span className="font-medium">Verdict</span>
                        <Badge variant={result.verdict === FraudVerdict.APPROVE ? "default" : "destructive"} className={result.verdict === FraudVerdict.APPROVE ? "bg-green-600 hover:bg-green-700" : ""}>
                            {result.verdict}
                        </Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <span className="font-medium">Risk Score</span>
                        <div className="flex items-center gap-2">
                            <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className={`h-full ${result.riskScore < 50 ? "bg-green-500" : "bg-red-500"}`}
                                    style={{ width: `${result.riskScore}%` }}
                                />
                            </div>
                            <span className="font-bold">{result.riskScore}/100</span>
                        </div>
                    </div>

                    {result.reasons && result.reasons.length > 0 && (
                        <Alert variant="destructive">
                            <AlertTitle>Risk Factors</AlertTitle>
                            <AlertDescription>
                                <ul className="list-disc list-inside text-sm mt-1">
                                    {result.reasons.map((reason, idx) => (
                                        <li key={idx}>{reason}</li>
                                    ))}
                                </ul>
                            </AlertDescription>
                        </Alert>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
