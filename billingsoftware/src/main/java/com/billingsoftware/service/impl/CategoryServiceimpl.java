package com.billingsoftware.service.impl;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import com.billingsoftware.repository.ItemRepository;
import com.billingsoftware.service.FileUploadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.billingsoftware.entity.CategoryEntity;
import com.billingsoftware.io.CategoryRequest;
import com.billingsoftware.io.CategoryResponse;
import com.billingsoftware.repository.CategoryRepository;
import com.billingsoftware.service.CategoryService;

import org.springframework.web.multipart.MultipartFile;

@Service
public class CategoryServiceimpl implements CategoryService {

    private final CategoryRepository categoryRepository;
    private final FileUploadService fileUploadService;
    private final ItemRepository itemRepository;

    @Autowired
    public CategoryServiceimpl(CategoryRepository categoryRepository,
                               FileUploadService fileUploadService, ItemRepository itemRepository) {
        this.categoryRepository = categoryRepository;
        this.fileUploadService = fileUploadService;
        this.itemRepository = itemRepository;
    }

    @Override
    public CategoryResponse add(CategoryRequest request, MultipartFile file) {
        String imgUrl = fileUploadService.uploadFile(file);
        CategoryEntity newCategory = convertToEntity(request);
        newCategory.setImgUrl(imgUrl);
        newCategory = categoryRepository.save(newCategory);

        return convertToResponse(newCategory);
    }

    @Override
    public List<CategoryResponse> read() {
        return categoryRepository.findAll()
                .stream()
                .map(categoryEntity -> convertToResponse(categoryEntity))
                .collect(Collectors.toList());
    }

    @Override
    public void delete(String categoryId) {
        CategoryEntity existingCategory = categoryRepository.findByCategoryId(categoryId)
                .orElseThrow(()-> new RuntimeException("Category not found: " + categoryId));

        fileUploadService.deleteFile(existingCategory.getImgUrl());
        categoryRepository.delete(existingCategory);
    }

    private CategoryEntity convertToEntity(CategoryRequest request) {
        return CategoryEntity.builder()
        .categoryId(UUID.randomUUID().toString())
        .name(request.getName())
        .description(request.getDescription())
        .bgcolor(request.getBgcolor())
                .build();
    }

    private CategoryResponse convertToResponse(CategoryEntity newCategory) {

        Integer itemsCount =itemRepository.countByCategoryId(newCategory.getId());

        return CategoryResponse.builder()
                .categoryId(newCategory.getCategoryId())
                .name(newCategory.getName())
                .description(newCategory.getDescription())
                .bgcolor(newCategory.getBgcolor())
                .imgUrl(newCategory.getImgUrl())
                .createdAt(newCategory.getCreatedAt())
                .updatedAt(newCategory.getUpdatedAt())
                .items(itemsCount)
                .build();
    }
}
