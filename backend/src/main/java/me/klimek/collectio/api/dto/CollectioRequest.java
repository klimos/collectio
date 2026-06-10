package me.klimek.collectio.api.dto;

import jakarta.validation.constraints.NotBlank;

public record CollectioRequest(
    @NotBlank(message = "Collection name cannot be empty")
    String name,

    Long collectioTypeId
) {}
