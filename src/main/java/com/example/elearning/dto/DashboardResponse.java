package com.example.elearning.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardResponse {
    private long totalCourses;
    private long totalStudents;
    private double totalRevenue;
}
