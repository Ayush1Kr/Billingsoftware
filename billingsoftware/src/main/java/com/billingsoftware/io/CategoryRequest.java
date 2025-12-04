package com.billingsoftware.io;

import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
public class CategoryRequest {
    private String name;
    private String description;
    private String bgcolor;

    CategoryRequest(String name , String description, String  bgcolor){
        this.name = name;
        this.description = description;
        this.bgcolor = bgcolor;
    }
}
