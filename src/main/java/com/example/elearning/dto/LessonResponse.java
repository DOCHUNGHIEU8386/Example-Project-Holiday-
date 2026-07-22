package com.example.elearning.dto;

import lombok.Data;

@Data
public class LessonResponse {
    private Long id;
    private String title;
    private String content;
    private String videoUrl;
    private Long courseId;
    private String courseTitle;
}
