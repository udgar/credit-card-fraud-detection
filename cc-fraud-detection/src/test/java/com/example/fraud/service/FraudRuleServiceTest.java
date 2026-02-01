package com.example.fraud.service;

import com.example.fraud.model.FraudCheckRequest;
import com.example.fraud.model.FraudCheckResponse;
import com.example.fraud.model.FraudVerdict;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class FraudRuleServiceTest {

    private final FraudRuleService service = new FraudRuleService();

    @Test
    void testSafeTransaction() {
        FraudCheckRequest request = new FraudCheckRequest();
        request.setAmount(100.00);
        request.setIpAddress("127.0.0.1");

        FraudCheckResponse.FraudCheckResponseBuilder builder = FraudCheckResponse.builder();
        service.evaluateFraudRisk(request, builder);
        FraudCheckResponse response = builder.build();

        assertEquals(FraudVerdict.APPROVE, response.getVerdict());
        assertEquals(0, response.getRiskScore());
    }

    @Test
    void testHighAmount() {
        FraudCheckRequest request = new FraudCheckRequest();
        request.setAmount(6000.00); // > 5000
        request.setIpAddress("127.0.0.1");

        FraudCheckResponse.FraudCheckResponseBuilder builder = FraudCheckResponse.builder();
        service.evaluateFraudRisk(request, builder);
        FraudCheckResponse response = builder.build();

        assertEquals(FraudVerdict.MANUAL_REVIEW, response.getVerdict());
        assertEquals(30, response.getRiskScore());
        assertTrue(response.getReasons().contains("High Transaction Amount"));
    }

    @Test
    void testBlacklistedIP() {
        FraudCheckRequest request = new FraudCheckRequest();
        request.setAmount(100.00);
        request.setIpAddress("192.168.1.100"); // Blacklisted

        FraudCheckResponse.FraudCheckResponseBuilder builder = FraudCheckResponse.builder();
        service.evaluateFraudRisk(request, builder);
        FraudCheckResponse response = builder.build();

        assertEquals(FraudVerdict.REJECT, response.getVerdict());
        assertTrue(response.getRiskScore() >= 100);
        assertTrue(response.getReasons().contains("Blacklisted IP Address"));
    }
}
