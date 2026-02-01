package com.example.fraud.service;

import com.example.fraud.model.FraudCheckRequest;
import com.example.fraud.model.FraudCheckResponse;
import com.example.fraud.model.FraudVerdict;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class FraudRuleService {

    private static final List<String> BLACKLISTED_IPS = List.of("192.168.1.100", "10.0.0.99");
    private static final double HIGH_AMOUNT_THRESHOLD = 5000.00;

    public void evaluateFraudRisk(FraudCheckRequest request, FraudCheckResponse.FraudCheckResponseBuilder responseBuilder) {
        int riskScore = 0;
        List<String> reasons = new ArrayList<>();

        // Rule 1: High Transaction Amount (+30 risk)
        if (request.getAmount() > HIGH_AMOUNT_THRESHOLD) {
            riskScore += 30;
            reasons.add("High Transaction Amount");
        }
        
        // Rule 2: Extremely High Transaction Amount (+80 risk) - Instant Manual Review
        if (request.getAmount() > 20000.00) {
            riskScore += 80;
            reasons.add("Extremely High Amount");
        }

        // Rule 3: Blacklisted IP (+100 risk) - Instant Reject
        if (BLACKLISTED_IPS.contains(request.getIpAddress())) {
            riskScore += 100;
            reasons.add("Blacklisted IP Address");
        }
        
        // Rule 4: Suspicious Merchant ID (Mock)
        if ("MOCK_SUSPICIOUS_MERCHANT".equals(request.getMerchantId())) {
            riskScore += 50;
            reasons.add("Suspicious Merchant");
        }

        // Determine Verdict
        FraudVerdict verdict;
        if (riskScore >= 90) {
            verdict = FraudVerdict.REJECT;
        } else if (riskScore >= 20) {
            verdict = FraudVerdict.MANUAL_REVIEW;
        } else {
            verdict = FraudVerdict.APPROVE; 
        }

        responseBuilder.riskScore(riskScore);
        responseBuilder.verdict(verdict);
        responseBuilder.reasons(reasons);
    }
}
