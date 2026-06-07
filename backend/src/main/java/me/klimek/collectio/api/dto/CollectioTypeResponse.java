package me.klimek.collectio.api.dto;

import java.util.List;

public record CollectioTypeResponse(
    Long id,
    String name,
    List<AttributeDefinitionResponse> attributes
) {}
