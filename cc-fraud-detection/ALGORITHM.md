# Algorithm Documentation

This document outlines the algorithms and rules used in the Credit Card Fraud Detection System.

## 1. Credit Card Validation (Luhn Algorithm)

The system uses the **Luhn Algorithm** (also known as the modulus 10 or mod 10 algorithm) to validate credit card numbers. 

**Logic:**
1.  Remove any non-digit characters.
2.  Check if length is between 13 and 19 digits.
3.  Iterate from the last digit to the first:
    -   Double every second digit.
    -   If the result is greater than 9, subtract 9.
    -   Sum all digits.
4.  If the total sum is divisible by 10, the card number is valid.

**Implementation**: `CardValidationService.isValidLuhn()`

## 2. Fraud Detection Rules

The system calculates a **Risk Score** based on several rules. A higher score indicates a higher probability of fraud.

| Rule Description | Condition | Risk Score Impact |
| :--- | :--- | :--- |
| **High Transaction Amount** | Amount > $5,000.00 | +30 |
| **Extremely High Amount** | Amount > $20,000.00 | +80 |
| **Blacklisted IP Address** | IP matches known bad list | +100 |
| **Suspicious Merchant** | Merchant ID is flagged | +50 |

**Implementation**: `FraudRuleService.evaluateFraudRisk()`

## 3. Verdict Logic

The final verdict is determined by the total accumulated **Risk Score**.

| Risk Score Range | Verdict | Action |
| :--- | :--- | :--- |
| **>= 90** | **REJECT** | Transaction is automatically declined. |
| **20 - 89** | **MANUAL_REVIEW** | Transaction is flagged for human review. |
| **< 20** | **APPROVE** | Transaction is processed normally. |
