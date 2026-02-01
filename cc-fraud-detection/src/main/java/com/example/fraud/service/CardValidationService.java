package com.example.fraud.service;

import org.springframework.stereotype.Service;

@Service
public class CardValidationService {

    /**
     * Validates a credit card number using the Luhn Algorithm.
     * @param cardNumber the card number to validate
     * @return true if valid, false otherwise
     */
    public boolean isValidLuhn(String cardNumber) {
        if (cardNumber == null) {
            return false;
        }

        // Remove any spaces or dashes
        String sanitized = cardNumber.replaceAll("[^0-9]", "");

        if (sanitized.length() < 13 || sanitized.length() > 19) {
            return false;
        }

        int sum = 0;
        boolean alternate = false;

        for (int i = sanitized.length() - 1; i >= 0; i--) {
            int n = Integer.parseInt(sanitized.substring(i, i + 1));

            if (alternate) {
                n *= 2;
                if (n > 9) {
                    n -= 9;
                }
            }
            sum += n;
            alternate = !alternate;
        }

        return (sum % 10 == 0);
    }
}
