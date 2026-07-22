package com.example.elearning.mapper;

import com.example.elearning.dto.EnrollmentResponse;
import com.example.elearning.entity.Enrollment;

public class EnrollmentMapper {
    public static EnrollmentResponse toResponse(Enrollment enrollment) {
        if (enrollment == null) return null;
        EnrollmentResponse response = new EnrollmentResponse();
        response.setId(enrollment.getId());
        response.setStatus(enrollment.getStatus());
        if (enrollment.getUser() != null) {
            response.setUserId(enrollment.getUser().getId());
            response.setUserFullName(enrollment.getUser().getFullName());
            response.setUserEmail(enrollment.getUser().getEmail());
        }
        if (enrollment.getCourse() != null) {
            response.setCourseId(enrollment.getCourse().getId());
            response.setCourseTitle(enrollment.getCourse().getTitle());
            response.setCoursePrice(enrollment.getCourse().getPrice());
        }
        return response;
    }
}
