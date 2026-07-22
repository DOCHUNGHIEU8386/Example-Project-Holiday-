package com.example.elearning.service;

import com.example.elearning.dto.RoleRequest;
import com.example.elearning.dto.RoleResponse;
import com.example.elearning.entity.Role;
import com.example.elearning.exception.BadRequestException;
import com.example.elearning.exception.ResourceNotFoundException;
import com.example.elearning.mapper.RoleMapper;
import com.example.elearning.repository.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RoleService {

    @Autowired
    private RoleRepository roleRepository;

    public List<RoleResponse> getAllRoles() {
        return roleRepository.findAll().stream()
                .map(RoleMapper::toResponse)
                .collect(Collectors.toList());
    }

    public RoleResponse getRoleById(Long id) {
        Role role = roleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found with id " + id));
        return RoleMapper.toResponse(role);
    }

    public RoleResponse createRole(RoleRequest request) {
        if (roleRepository.findByName(request.getName()).isPresent()) {
            throw new BadRequestException("Role name already exists.");
        }

        Role role = new Role();
        role.setName(request.getName());
        role.setDescription(request.getDescription());

        Role savedRole = roleRepository.save(role);
        return RoleMapper.toResponse(savedRole);
    }

    public RoleResponse updateRole(Long id, RoleRequest request) {
        Role role = roleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found with id " + id));

        if (!role.getName().equalsIgnoreCase(request.getName()) && roleRepository.findByName(request.getName()).isPresent()) {
            throw new BadRequestException("Role name already exists.");
        }

        role.setName(request.getName());
        role.setDescription(request.getDescription());

        Role updatedRole = roleRepository.save(role);
        return RoleMapper.toResponse(updatedRole);
    }

    public void deleteRole(Long id) {
        Role role = roleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found with id " + id));
        
        if (role.getName().equals("ROLE_ADMIN") || role.getName().equals("ROLE_STUDENT")) {
            throw new BadRequestException("Cannot delete default system roles.");
        }
        
        roleRepository.delete(role);
    }
}
