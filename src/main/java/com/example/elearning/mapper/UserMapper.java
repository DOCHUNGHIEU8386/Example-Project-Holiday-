package com.example.elearning.mapper;

import com.example.elearning.dto.UserResponse;
import com.example.elearning.entity.User;

public class UserMapper {
    public static UserResponse toResponse(User user) {
        if (user == null) return null;
        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setFullName(user.getFullName());
        response.setEmail(user.getEmail());
        response.setAvatar(user.getAvatar());
        if (user.getRole() != null) {
            response.setRole(user.getRole().getName());
        }
        return response;
    }
}
