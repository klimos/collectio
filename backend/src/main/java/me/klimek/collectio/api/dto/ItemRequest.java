package me.klimek.collectio.api.dto;

public record ItemRequest(
    String name,
    String description,
    Long collectionId
) {}
