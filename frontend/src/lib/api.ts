export interface FraudCheckRequest {
    cardNumber: string;
    amount: number;
    ipAddress: string;
    merchantId: string;
}

export enum FraudVerdict {
    APPROVE = "APPROVE",
    MANUAL_REVIEW = "MANUAL_REVIEW",
    REJECT = "REJECT",
}

export interface FraudCheckResponse {
    isValid: boolean;
    riskScore: number;
    verdict: FraudVerdict;
    reasons?: string[];
}

export const checkFraud = async (
    data: FraudCheckRequest
): Promise<FraudCheckResponse> => {
    const response = await fetch("/api/v1/fraud/check", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error("Failed to check fraud");
    }

    return response.json();
};
