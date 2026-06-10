package me.klimek.collectio.api.dto;

import java.util.List;

public record ItemResponse(
    Long id,
    String name,
    String description,
    CollectioSummary collectio,
    List<ItemAttributeResponse> attributes
) {}
