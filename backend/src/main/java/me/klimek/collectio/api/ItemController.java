package me.klimek.collectio.api;

import me.klimek.collectio.api.dto.ItemCreateRequest;
import me.klimek.collectio.domain.Collection;
import me.klimek.collectio.domain.Item;
import me.klimek.collectio.repository.CollectionRepository;
import me.klimek.collectio.repository.ItemRepository;

import java.util.List;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/items")
public class ItemController {

    private final ItemRepository itemRepository;
    private final CollectionRepository collectionRepository;


    public ItemController(ItemRepository itemRepository,
                          CollectionRepository collectionRepository) {
        this.itemRepository = itemRepository;
        this.collectionRepository = collectionRepository;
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

    @GetMapping
    public List<Item> getItems(@RequestParam(required = false) Long collectionId) {

        if (collectionId != null) {
            return itemRepository.findByCollectionId(collectionId);
        }

        return itemRepository.findAll();
    }

}
