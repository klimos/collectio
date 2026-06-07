package me.klimek.collectio.api.controller;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import me.klimek.collectio.api.dto.AttributeValueRequest;
import me.klimek.collectio.api.dto.ItemRequest;
import me.klimek.collectio.domain.AttributeDefinition;
import me.klimek.collectio.domain.Collectio;
import me.klimek.collectio.domain.Item;
import me.klimek.collectio.domain.ItemAttribute;
import me.klimek.collectio.repository.AttributeDefinitionRepository;
import me.klimek.collectio.repository.CollectioRepository;
import me.klimek.collectio.repository.ItemRepository;

@RestController
@RequestMapping("/api/items")
public class ItemController {

    private final ItemRepository itemRepository;
    private final CollectioRepository collectioRepository;
    private final AttributeDefinitionRepository attributeDefinitionRepository;


    public ItemController(ItemRepository itemRepository,
            CollectioRepository collectioRepository,
            AttributeDefinitionRepository attributeDefinitionRepository) {
        this.itemRepository = itemRepository;
        this.collectioRepository = collectioRepository;
        this.attributeDefinitionRepository = attributeDefinitionRepository;
    }


    @GetMapping
    public List<Item> getItems(@RequestParam(required = false) Long collectioId) {
        if (collectioId != null) {
            return itemRepository.findByCollectioId(collectioId);
        }

        return itemRepository.findAll();
    }

    @GetMapping("/{id}")
    public Item getItemById(@PathVariable Long id) {
        return itemRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Item not found with id: " + id
                ));
    }

    @PostMapping
    public Item create(@Valid @RequestBody ItemRequest request) {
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

        return itemRepository.save(item);
    }

    @PutMapping("/{id}")
    public Item update(@PathVariable Long id, @Valid @RequestBody ItemRequest request) {
        Item item = getItemById(id);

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

        return itemRepository.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        itemRepository.delete(getItemById(id));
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
