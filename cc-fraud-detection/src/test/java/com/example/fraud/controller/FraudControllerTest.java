package com.example.fraud.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.example.fraud.model.FraudCheckRequest;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class FraudControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void testCheckFraud_ValidAndSafe() throws Exception {
        FraudCheckRequest request = new FraudCheckRequest();
        request.setCardNumber("1234567890123452"); // Valid
        request.setAmount(150.0);
        request.setIpAddress("192.168.0.1");

        mockMvc.perform(post("/api/v1/fraud/check")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.valid").value(true))
                .andExpect(jsonPath("$.verdict").value("APPROVE"));
    }

    @Test
    void testCheckFraud_InvalidLuhn() throws Exception {
        FraudCheckRequest request = new FraudCheckRequest();
        request.setCardNumber("4532715698520368"); // Invalid
        request.setAmount(50.0);
        request.setIpAddress("192.168.0.1");

        mockMvc.perform(post("/api/v1/fraud/check")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.valid").value(false))
                .andExpect(jsonPath("$.verdict").value("REJECT"));
    }
}
