package com.example.elearning.mapper;

import com.example.elearning.dto.CourseResponse;
import com.example.elearning.entity.Course;

public class CourseMapper {
    public static CourseResponse toResponse(Course course) {
        if (course == null) return null;
        CourseResponse response = new CourseResponse();
        response.setId(course.getId());
        response.setTitle(course.getTitle());
        response.setDescription(course.getDescription());
        response.setPrice(course.getPrice());
        if (course.getCategory() != null) {
            response.setCategoryId(course.getCategory().getId());
            response.setCategoryName(course.getCategory().getName());
        }
        return response;
    }
}
