package me.klimek.collectio.api.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import me.klimek.collectio.api.dto.ItemCreateRequest;
import me.klimek.collectio.domain.Collection;
import me.klimek.collectio.domain.Item;
import me.klimek.collectio.repository.CollectionRepository;
import me.klimek.collectio.repository.ItemRepository;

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
        return itemRepository.findById(id).orElseThrow(() ->
            new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Item not found with id: " + id
            ));
    }

    @PostMapping
    public Item create(@RequestBody ItemCreateRequest request) {
        Collection collection = collectionRepository
            .findById(request.collectionId()).orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Collection not found with id: " + request.collectionId()
        ));

        Item item = new Item(request.name(), request.description(), collection);

        return itemRepository.save(item);
    }

    @PutMapping("/{id}")
    public Item update(@PathVariable Long id, @RequestBody ItemCreateRequest request) {
        Item item = getItemById(id);

        Collection collection = collectionRepository
            .findById(request.collectionId()).orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Collection not found with id: " + request.collectionId()
        ));

        item.setName(request.name());
        item.setDescription(request.description());
        item.setCollection(collection);

        return itemRepository.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        itemRepository.delete(getItemById(id));
    }

}
