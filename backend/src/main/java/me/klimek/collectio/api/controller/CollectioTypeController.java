package me.klimek.collectio.api.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import me.klimek.collectio.api.dto.AttributeDefinitionResponse;
import me.klimek.collectio.api.dto.CollectioTypeResponse;
import me.klimek.collectio.domain.CollectioType;
import me.klimek.collectio.domain.CollectioTypeAttribute;
import me.klimek.collectio.repository.CollectioTypeRepository;

@RestController
@RequestMapping("/api/collectio-types")
public class CollectioTypeController {

    private final CollectioTypeRepository collectioTypeRepository;


    public CollectioTypeController(CollectioTypeRepository collectioTypeRepository) {
        this.collectioTypeRepository = collectioTypeRepository;
    }


    @GetMapping
    public List<CollectioTypeResponse> getAll() {
        return collectioTypeRepository.findAll().stream().map(this::toResponse).toList();
    }

    @GetMapping("/{id}")
    public CollectioTypeResponse getCollectioTypeById(@PathVariable Long id) {
        CollectioType collectioType = collectioTypeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Collectio type not found with id: " + id
                ));

        return toResponse(collectioType);
    }


    private CollectioTypeResponse toResponse(CollectioType collectioType) {
        List<AttributeDefinitionResponse> attributes = collectioType.getCollectioTypeAttributes()
                .stream()
                .sorted((a, b) -> Integer.compare(a.getDisplayOrder(), b.getDisplayOrder()))
                .map(this::toAttributeResponse)
                .toList();

        return new CollectioTypeResponse(collectioType.getId(), collectioType.getName(), attributes);
    }

    private AttributeDefinitionResponse toAttributeResponse(
            CollectioTypeAttribute collectioTypeAttribute) {
        return new AttributeDefinitionResponse(
                collectioTypeAttribute.getAttributeDefinition().getId(),
                collectioTypeAttribute.getAttributeDefinition().getKey(),
                collectioTypeAttribute.getEffectiveLabel(),
                collectioTypeAttribute.getAttributeDefinition().getDescription(),
                collectioTypeAttribute.isRequired(),
                collectioTypeAttribute.getDisplayOrder()
        );
    }

}
