package com.example.elearning.mapper;

import com.example.elearning.dto.RoleResponse;
import com.example.elearning.entity.Role;

public class RoleMapper {
    public static RoleResponse toResponse(Role role) {
        if (role == null) return null;
        RoleResponse response = new RoleResponse();
        response.setId(role.getId());
        response.setName(role.getName());
        response.setDescription(role.getDescription());
        return response;
    }
}
