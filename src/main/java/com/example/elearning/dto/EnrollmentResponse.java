package com.example.elearning.dto;

import lombok.Data;

@Data
public class EnrollmentResponse {
    private Long id;
    private Long userId;
    private String userFullName;
    private String userEmail;
    private Long courseId;
    private String courseTitle;
    private Double coursePrice;
    private String status;
}
