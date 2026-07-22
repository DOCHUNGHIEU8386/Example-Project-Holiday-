package com.example.elearning.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.Data;

@Data
public class CourseRequest {
    @NotBlank(message = "Course title is required")
    private String title;

    private String description;

    @NotNull(message = "Course price is required")
    @PositiveOrZero(message = "Price must be greater than or equal to 0")
    private Double price;

    @NotNull(message = "Category ID is required")
    private Long categoryId;
}
