package com.example.elearning.mapper;

import com.example.elearning.dto.LessonResponse;
import com.example.elearning.entity.Lesson;

public class LessonMapper {
    public static LessonResponse toResponse(Lesson lesson) {
        if (lesson == null) return null;
        LessonResponse response = new LessonResponse();
        response.setId(lesson.getId());
        response.setTitle(lesson.getTitle());
        response.setContent(lesson.getContent());
        response.setVideoUrl(lesson.getVideoUrl());
        if (lesson.getCourse() != null) {
            response.setCourseId(lesson.getCourse().getId());
            response.setCourseTitle(lesson.getCourse().getTitle());
        }
        return response;
    }
}
