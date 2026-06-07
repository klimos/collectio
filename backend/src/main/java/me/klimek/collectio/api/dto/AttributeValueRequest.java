package me.klimek.collectio.api.dto;

public record AttributeValueRequest(
    Long attributeDefinitionId,
    String value
) {}
