package me.klimek.collectio.api.dto;

public record CollectioResponse(
    Long id,
    String name,
    CollectioTypeResponse collectioType,
    int itemCount
) {}
