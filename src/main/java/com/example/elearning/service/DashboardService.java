package com.example.elearning.service;

import com.example.elearning.dto.DashboardResponse;
import com.example.elearning.repository.CourseRepository;
import com.example.elearning.repository.EnrollmentRepository;
import com.example.elearning.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    public DashboardResponse getStats() {
        long totalCourses = courseRepository.count();
        long totalStudents = userRepository.countByRoleName("ROLE_STUDENT");
        
        double totalRevenue = enrollmentRepository.findAll().stream()
                .filter(enrollment -> enrollment.getStatus().equals("ACTIVE") || enrollment.getStatus().equals("COMPLETED"))
                .mapToDouble(enrollment -> enrollment.getCourse() != null ? enrollment.getCourse().getPrice() : 0.0)
                .sum();

        return DashboardResponse.builder()
                .totalCourses(totalCourses)
                .totalStudents(totalStudents)
                .totalRevenue(totalRevenue)
                .build();
    }
}
