package com.billingsoftware.io;

import java.sql.Timestamp;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CategoryResponse {
    private String categoryId;
    private String name;
    private String description;
    private String bgcolor;
    private Timestamp createdAt;
    private Timestamp updatedAt;
    private String imgUrl;
    private Integer items;

    CategoryResponse(String categoryId, String name, String description, String bgcolor, Timestamp createdAt, Timestamp updatedAt, String imgUrl , Integer items){
        this.categoryId = categoryId;
        this.name = name;
        this.description = description;
        this.bgcolor = bgcolor;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.imgUrl = imgUrl;
        this.items = items;
    }
}
