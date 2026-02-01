# Request Samples

This document provides valid and invalid JSON request samples for the Credit Card Fraud Detection System.

## Endpoint

`POST /api/fraud/check`

## 1. Valid Request (Approved)

**Scenario**: A standard low-value transaction with a clean IP address.

**Request:**
```json
{
  "cardNumber": "1234567890123452",
  "amount": 150.00,
  "ipAddress": "192.168.0.1",
  "merchantId": "MERCHANT_XYZ"
}
```

**Expected Verdict**: `APPROVE`

---

## 2. Low Risk Request (Manual Review)

**Scenario**: The transaction amount exceeds the high threshold ($5,000.00), triggering a manual review.

**Request:**
```json
{
  "cardNumber": "1234567890123452",
  "amount": 5500.00,
  "ipAddress": "192.168.0.1",
  "merchantId": "LUXURY_GOODS_INC"
}
```

**Expected Verdict**: `MANUAL_REVIEW`

---

## 3. Invalid Request (Rejected - Blacklisted IP)

**Scenario**: The request originates from a known malicious IP address (`10.0.0.99`).

**Request:**
```json
{
  "cardNumber": "1234567890123452",
  "amount": 200.00,
  "ipAddress": "10.0.0.99",
  "merchantId": "MERCHANT_ABC"
}
```

**Expected Verdict**: `REJECT`

---

## 4. Invalid Request (Rejected - Suspicious Merchant + High Amount)

**Scenario**: High transaction amount combined with a flagged suspicious merchant ID.

**Request:**
```json
{
  "cardNumber": "1234567890123452",
  "amount": 21000.00,
  "ipAddress": "192.168.0.25",
  "merchantId": "MOCK_SUSPICIOUS_MERCHANT"
}
```

**Expected Verdict**: `REJECT`
