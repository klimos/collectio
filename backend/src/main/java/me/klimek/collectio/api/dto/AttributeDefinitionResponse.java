package me.klimek.collectio.api.dto;

public record AttributeDefinitionResponse(
    Long id,
    String key,
    String effectiveLabel,
    String description,
    boolean required,
    int displayOrder
) {}
