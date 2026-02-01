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

### Sample 2
**Scenario**: Limit boundary transaction.
**Request:**
```json
{
  "cardNumber": "4532015112830364",
  "amount": 4999.99,
  "ipAddress": "8.8.8.8",
  "merchantId": "SAFE_RETAIL_LTD"
}
```
**Expected Verdict**: `APPROVE`

### Sample 3
**Scenario**: Small micro-transaction.
**Request:**
```json
{
  "cardNumber": "4111111111111111",
  "amount": 1.50,
  "ipAddress": "172.16.0.23",
  "merchantId": "COFFEE_SHOP_01"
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

### Sample 2
**Scenario**: High value transaction just under the rejection threshold.
**Request:**
```json
{
  "cardNumber": "4532015112830364",
  "amount": 19999.00,
  "ipAddress": "192.168.0.50",
  "merchantId": "PREMIUM_MOTORS"
}
```
**Expected Verdict**: `MANUAL_REVIEW`

### Sample 3
**Scenario**: Suspicious Merchant ID but low amount (Risk score 50 triggers Manual Review).
**Request:**
```json
{
  "cardNumber": "4111111111111111",
  "amount": 100.00,
  "ipAddress": "10.0.0.5",
  "merchantId": "MOCK_SUSPICIOUS_MERCHANT"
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

### Sample 2
**Scenario**: Another known malicious IP from the blacklist.
**Request:**
```json
{
  "cardNumber": "4532015112830364",
  "amount": 50.00,
  "ipAddress": "192.168.1.100",
  "merchantId": "GAMING_STORE"
}
```
**Expected Verdict**: `REJECT`

### Sample 3
**Scenario**: Blacklisted IP attempting a high value transaction.
**Request:**
```json
{
  "cardNumber": "4111111111111111",
  "amount": 10000.00,
  "ipAddress": "10.0.0.99",
  "merchantId": "ELECTRONICS_HUB"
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

### Sample 2
**Scenario**: Extremely high amount (> $20,000) triggers instant high risk.
**Request:**
```json
{
  "cardNumber": "4532015112830364",
  "amount": 50000.00,
  "ipAddress": "192.168.0.10",
  "merchantId": "REAL_ESTATE_AGENCY"
}
```
**Expected Verdict**: `REJECT`

### Sample 3
**Scenario**: Suspicious Merchant combined with Blacklisted IP.
**Request:**
```json
{
  "cardNumber": "4111111111111111",
  "amount": 100.00,
  "ipAddress": "192.168.1.100",
  "merchantId": "MOCK_SUSPICIOUS_MERCHANT"
}
```
**Expected Verdict**: `REJECT`
