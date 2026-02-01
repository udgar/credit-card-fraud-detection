package com.example.fraud.model;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class FraudCheckResponse {
    private boolean isValid;
    private int riskScore;
    private FraudVerdict verdict;
    private List<String> reasons;
}
