package com.example.fraud.controller;

import com.example.fraud.model.FraudCheckRequest;
import com.example.fraud.model.FraudCheckResponse;
import com.example.fraud.service.CardValidationService;
import com.example.fraud.service.FraudRuleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/fraud")
@RequiredArgsConstructor
public class FraudController {

    private final CardValidationService cardValidationService;
    private final FraudRuleService fraudRuleService;

    @PostMapping("/check")
    public ResponseEntity<FraudCheckResponse> checkFraud(@RequestBody FraudCheckRequest request) {
        // 1. Validate Card Number (Luhn)
        boolean isValid = cardValidationService.isValidLuhn(request.getCardNumber());

        var responseBuilder = FraudCheckResponse.builder()
                .isValid(isValid);

        // 2. Evaluate Fraud Risk (only if card is technically valid structure, or maybe always? doing always for now)
        fraudRuleService.evaluateFraudRisk(request, responseBuilder);
        
        // If card is invalid by Luhn, we might want to flag it as REJECT immediately regardless of score
        if (!isValid) {
            responseBuilder.reasons(java.util.List.of("Invalid Card Number Structure (Luhn Check Failed)"));
            responseBuilder.verdict(com.example.fraud.model.FraudVerdict.REJECT);
            responseBuilder.riskScore(100);
        }

        return ResponseEntity.ok(responseBuilder.build());
    }
}
