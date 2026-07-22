package com.example.elearning.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class LessonRequest {
    @NotBlank(message = "Lesson title is required")
    private String title;

    private String content;

    private String videoUrl;

    @NotNull(message = "Course ID is required")
    private Long courseId;
}
