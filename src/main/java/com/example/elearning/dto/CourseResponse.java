package com.example.elearning.dto;

import lombok.Data;

@Data
public class CourseResponse {
    private Long id;
    private String title;
    private String description;
    private Double price;
    private Long categoryId;
    private String categoryName;
}
