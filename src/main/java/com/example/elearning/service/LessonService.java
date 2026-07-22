package com.example.elearning.service;

import com.example.elearning.dto.LessonRequest;
import com.example.elearning.dto.LessonResponse;
import com.example.elearning.entity.Course;
import com.example.elearning.entity.Lesson;
import com.example.elearning.entity.User;
import com.example.elearning.exception.BadRequestException;
import com.example.elearning.exception.ResourceNotFoundException;
import com.example.elearning.mapper.LessonMapper;
import com.example.elearning.repository.CourseRepository;
import com.example.elearning.repository.EnrollmentRepository;
import com.example.elearning.repository.LessonRepository;
import com.example.elearning.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class LessonService {

    @Autowired
    private LessonRepository lessonRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private UserRepository userRepository;

    public List<LessonResponse> getAllLessons() {
        return lessonRepository.findAll().stream()
                .map(LessonMapper::toResponse)
                .collect(Collectors.toList());
    }

    public List<LessonResponse> getLessonsByCourseId(Long courseId, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        if (user.getRole() != null && user.getRole().getName().equals("ROLE_STUDENT")) {
            boolean enrolled = enrollmentRepository.existsByUserIdAndCourseId(user.getId(), courseId);
            if (!enrolled) {
                throw new BadRequestException("You must be enrolled in this course to access lessons.");
            }
        }

        return lessonRepository.findByCourseId(courseId).stream()
                .map(LessonMapper::toResponse)
                .collect(Collectors.toList());
    }

    public LessonResponse getLessonById(Long id, String userEmail) {
        Lesson lesson = lessonRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lesson not found with id " + id));

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (user.getRole() != null && user.getRole().getName().equals("ROLE_STUDENT")) {
            boolean enrolled = enrollmentRepository.existsByUserIdAndCourseId(user.getId(), lesson.getCourse().getId());
            if (!enrolled) {
                throw new BadRequestException("You must be enrolled in this course to view this lesson.");
            }
        }

        return LessonMapper.toResponse(lesson);
    }

    public LessonResponse createLesson(LessonRequest request) {
        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id " + request.getCourseId()));

        Lesson lesson = new Lesson();
        lesson.setTitle(request.getTitle());
        lesson.setContent(request.getContent());
        lesson.setVideoUrl(request.getVideoUrl());
        lesson.setCourse(course);

        Lesson savedLesson = lessonRepository.save(lesson);
        return LessonMapper.toResponse(savedLesson);
    }

    public LessonResponse updateLesson(Long id, LessonRequest request) {
        Lesson lesson = lessonRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lesson not found with id " + id));

        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id " + request.getCourseId()));

        lesson.setTitle(request.getTitle());
        lesson.setContent(request.getContent());
        lesson.setVideoUrl(request.getVideoUrl());
        lesson.setCourse(course);

        Lesson updatedLesson = lessonRepository.save(lesson);
        return LessonMapper.toResponse(updatedLesson);
    }

    public void deleteLesson(Long id) {
        Lesson lesson = lessonRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lesson not found with id " + id));
        lessonRepository.delete(lesson);
    }
}
