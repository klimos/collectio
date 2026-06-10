package me.klimek.collectio.api.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public record CollectioSummary(
    Long id,
    String name,

    @JsonProperty("collectioTypeId")
    Long collectioTypeId
) {}
