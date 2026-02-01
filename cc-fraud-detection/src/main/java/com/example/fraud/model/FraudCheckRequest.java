package com.example.fraud.model;

import lombok.Data;

@Data
public class FraudCheckRequest {
    private String cardNumber;
    private double amount;
    private String ipAddress;
    private String merchantId;
}
