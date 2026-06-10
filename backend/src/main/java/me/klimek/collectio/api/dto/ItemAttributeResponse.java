package me.klimek.collectio.api.dto;

public record ItemAttributeResponse(
    Long id,
    Long attributeDefinitionId,
    String key,
    String effectiveLabel,
    String description,
    String value
) {}
