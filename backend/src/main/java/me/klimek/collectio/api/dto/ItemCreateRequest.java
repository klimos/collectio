package me.klimek.collectio.api.dto;

public record ItemCreateRequest(
        String name,
        String description,
        Long collectionId
) {}
