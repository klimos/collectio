package me.klimek.collectio.api.controller;

import me.klimek.collectio.api.dto.ItemCreateRequest;
import me.klimek.collectio.domain.Collection;
import me.klimek.collectio.domain.Item;
import me.klimek.collectio.repository.CollectionRepository;
import me.klimek.collectio.repository.ItemRepository;

import java.util.List;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/items")
public class ItemController {

    private final ItemRepository itemRepository;
    private final CollectionRepository collectionRepository;


    public ItemController(ItemRepository itemRepository,
                          CollectionRepository collectionRepository) {
        this.itemRepository = itemRepository;
        this.collectionRepository = collectionRepository;
    }


     @GetMapping
    public List<Item> getItems(@RequestParam(required = false) Long collectionId) {

        if (collectionId != null) {
            return itemRepository.findByCollectionId(collectionId);
        }

        return itemRepository.findAll();
    }

    @GetMapping("/{id}")
    public Item getItemById(@PathVariable Long id) {
        return itemRepository.findById(id)
                .orElseThrow(() ->
                        new org.springframework.web.server.ResponseStatusException(
                                org.springframework.http.HttpStatus.NOT_FOUND,
                                "Item not found with id: " + id
                        ));
    }

   @PostMapping
    public Item create(@RequestBody ItemCreateRequest request) {

        Collection collection = collectionRepository.findById(request.collectionId())
                .orElseThrow(() -> new RuntimeException("Collection not found"));

        Item item = new Item(
                request.name(),
                request.description(),
                collection
        );

        return itemRepository.save(item);
    }

    @PutMapping("/{id}")
    public Item update(
            @PathVariable Long id,
            @RequestBody ItemCreateRequest request
    ) {

        Item item = itemRepository.findById(id)
                .orElseThrow(() ->
                        new org.springframework.web.server.ResponseStatusException(
                                org.springframework.http.HttpStatus.NOT_FOUND,
                                "Item not found with id: " + id
                        ));

        Collection collection = collectionRepository
                .findById(request.collectionId())
                .orElseThrow(() ->
                        new RuntimeException("Collection not found"));

        item.setName(request.name());
        item.setDescription(request.description());
        item.setCollection(collection);

        return itemRepository.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {

        Item item = itemRepository.findById(id)
                .orElseThrow(() ->
                        new org.springframework.web.server.ResponseStatusException(
                                org.springframework.http.HttpStatus.NOT_FOUND,
                                "Item not found with id: " + id
                        ));

        itemRepository.delete(item);
    }

}
