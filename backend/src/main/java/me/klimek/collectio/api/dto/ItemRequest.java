package me.klimek.collectio.api.dto;

import java.util.List;
import jakarta.validation.constraints.NotBlank;

public record ItemRequest(
    @NotBlank(message = "Item name cannot be empty")
    String name,

    String description,
    Long collectioId,
    List<AttributeValueRequest> attributes
) {}
