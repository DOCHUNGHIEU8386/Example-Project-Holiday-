package com.example.elearning.config;

import com.example.elearning.entity.Role;
import com.example.elearning.entity.User;
import com.example.elearning.repository.RoleRepository;
import com.example.elearning.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        Role adminRole = roleRepository.findByName("ROLE_ADMIN").orElseGet(() -> {
            Role role = new Role();
            role.setName("ROLE_ADMIN");
            role.setDescription("Administrator role with full system control");
            return roleRepository.save(role);
        });

        Role studentRole = roleRepository.findByName("ROLE_STUDENT").orElseGet(() -> {
            Role role = new Role();
            role.setName("ROLE_STUDENT");
            role.setDescription("Student role for course enrollment and learning");
            return roleRepository.save(role);
        });

        if (!userRepository.existsByEmail("admin@elearning.com")) {
            User admin = new User();
            admin.setFullName("System Administrator");
            admin.setEmail("admin@elearning.com");
            admin.setPassword(passwordEncoder.encode("123456"));
            admin.setRole(adminRole);
            userRepository.save(admin);
        }
        
        if (!userRepository.existsByEmail("student@elearning.com")) {
            User student = new User();
            student.setFullName("John Doe");
            student.setEmail("student@elearning.com");
            student.setPassword(passwordEncoder.encode("123456"));
            student.setRole(studentRole);
            userRepository.save(student);
        }
    }
}
