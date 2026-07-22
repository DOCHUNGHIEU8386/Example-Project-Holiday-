package com.example.elearning.mapper;

import com.example.elearning.dto.CategoryResponse;
import com.example.elearning.entity.Category;

public class CategoryMapper {
    public static CategoryResponse toResponse(Category category) {
        if (category == null) return null;
        CategoryResponse response = new CategoryResponse();
        response.setId(category.getId());
        response.setName(category.getName());
        response.setDescription(category.getDescription());
        return response;
    }
}
