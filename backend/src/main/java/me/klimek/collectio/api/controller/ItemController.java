package me.klimek.collectio.api.controller;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import me.klimek.collectio.api.dto.AttributeValueRequest;
import me.klimek.collectio.api.dto.CollectioSummary;
import me.klimek.collectio.api.dto.ItemAttributeResponse;
import me.klimek.collectio.api.dto.ItemRequest;
import me.klimek.collectio.api.dto.ItemResponse;
import me.klimek.collectio.domain.AttributeDefinition;
import me.klimek.collectio.domain.Collectio;
import me.klimek.collectio.domain.CollectioTypeAttribute;
import me.klimek.collectio.domain.Item;
import me.klimek.collectio.domain.ItemAttribute;
import me.klimek.collectio.repository.AttributeDefinitionRepository;
import me.klimek.collectio.repository.CollectioRepository;
import me.klimek.collectio.repository.CollectioTypeAttributeRepository;
import me.klimek.collectio.repository.ItemRepository;

@RestController
@RequestMapping("/api/items")
public class ItemController {

    private final ItemRepository itemRepository;
    private final CollectioRepository collectioRepository;
    private final AttributeDefinitionRepository attributeDefinitionRepository;
    private final CollectioTypeAttributeRepository collectioTypeAttributeRepository;


    public ItemController(ItemRepository itemRepository,
            CollectioRepository collectioRepository,
            AttributeDefinitionRepository attributeDefinitionRepository,
            CollectioTypeAttributeRepository collectioTypeAttributeRepository) {
        this.itemRepository = itemRepository;
        this.collectioRepository = collectioRepository;
        this.attributeDefinitionRepository = attributeDefinitionRepository;
        this.collectioTypeAttributeRepository = collectioTypeAttributeRepository;
    }


    @GetMapping
    public List<ItemResponse> getItems(@RequestParam(required = false) Long collectioId) {
        if (collectioId != null) {
            return itemRepository.findByCollectioId(collectioId).stream().map(this::toResponse).toList();
        }
        return itemRepository.findAll().stream().map(this::toResponse).toList();
    }

    @GetMapping("/{id}")
    public ItemResponse getItemById(@PathVariable Long id) {
        return toResponse(findItemById(id));
    }

    @PostMapping
    public ItemResponse create(@Valid @RequestBody ItemRequest request) {
        Collectio collectio = collectioRepository.findById(request.collectioId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Collectio not found with id: " + request.collectioId()
                ));

        Item item = new Item(request.name(), request.description(), collectio);

        if (request.attributes() != null && !request.attributes().isEmpty()) {
            validateAttributes(request.attributes(), collectio);

            for (AttributeValueRequest attr : request.attributes()) {
                AttributeDefinition definition = attributeDefinitionRepository
                        .findById(attr.attributeDefinitionId())
                        .orElseThrow(() -> new ResponseStatusException(
                                HttpStatus.BAD_REQUEST,
                                "Attribute definition not found with id: " + attr.attributeDefinitionId()
                        ));

                item.getAttributes().add(new ItemAttribute(item, definition, attr.value()));
            }
        }

        return toResponse(itemRepository.save(item));
    }

    @PutMapping("/{id}")
    public ItemResponse update(@PathVariable Long id, @Valid @RequestBody ItemRequest request) {
        Item item = findItemById(id);

        Collectio collectio = collectioRepository.findById(request.collectioId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Collectio not found with id: " + request.collectioId()
                ));

        item.setName(request.name());
        item.setDescription(request.description());
        item.setCollectio(collectio);

        if (request.attributes() != null) {
            validateAttributes(request.attributes(), collectio);
            item.getAttributes().clear();

            for (AttributeValueRequest attr : request.attributes()) {
                AttributeDefinition definition = attributeDefinitionRepository
                        .findById(attr.attributeDefinitionId())
                        .orElseThrow(() -> new ResponseStatusException(
                                HttpStatus.BAD_REQUEST,
                                "Attribute definition not found with id: " + attr.attributeDefinitionId()
                        ));

                item.getAttributes().add(new ItemAttribute(item, definition, attr.value()));
            }
        }

        return toResponse(itemRepository.save(item));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        itemRepository.delete(findItemById(id));
    }


    private ItemResponse toResponse(Item item) {
        List<ItemAttributeResponse> attributes = item.getAttributes()
                .stream()
                .map(attr -> {
                    String effectiveLabel = collectioTypeAttributeRepository
                            .findByCollectioTypeAndAttributeDefinition(
                                    item.getCollectio().getCollectioType(),
                                    attr.getAttributeDefinition()
                            )
                            .map(CollectioTypeAttribute::getEffectiveLabel)
                            .orElse(attr.getAttributeDefinition().getLabel());

                    return new ItemAttributeResponse(
                            attr.getId(),
                            attr.getAttributeDefinition().getId(),
                            attr.getAttributeDefinition().getKey(),
                            effectiveLabel,
                            attr.getAttributeDefinition().getDescription(),
                            attr.getValue()
                    );
                })
                .toList();

        return new ItemResponse(
                item.getId(),
                item.getName(),
                item.getDescription(),
                new CollectioSummary(
                        item.getCollectio().getId(),
                        item.getCollectio().getName(),
                        item.getCollectio().getCollectioType().getId()
                ),
                attributes
        );
    }

    private Item findItemById(Long id) {
        return itemRepository.findById(id).orElseThrow(() ->
            new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Item not found with id: " + id
            ));
    }

    // Validates that all submitted attribute definition IDs are allowed for this collectio's type
    private void validateAttributes(List<AttributeValueRequest> attributes, Collectio collectio) {
        Set<Long> allowedIds = collectio.getCollectioType()
                .getCollectioTypeAttributes()
                .stream()
                .map(cta -> cta.getAttributeDefinition().getId())
                .collect(Collectors.toSet());

        for (AttributeValueRequest attr : attributes) {
            if (!allowedIds.contains(attr.attributeDefinitionId())) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Attribute definition id " + attr.attributeDefinitionId()
                        + " is not allowed for this collectio type"
                );
            }
        }
    }

}
