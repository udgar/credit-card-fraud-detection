package com.example.fraud.service;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class CardValidationServiceTest {

    private final CardValidationService service = new CardValidationService();

    @Test
    void testValidCardNumber() {
        // Valid Visa (Test number)
        assertTrue(service.isValidLuhn("1234567890123452"));
    }

    @Test
    void testInvalidCardNumber() {
        // Invalid check digit
        assertFalse(service.isValidLuhn("4532715698520368"));
    }

    @Test
    void testTooShort() {
        assertFalse(service.isValidLuhn("123"));
    }
}
