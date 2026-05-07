package me.klimek.collectio.repository;

import me.klimek.collectio.domain.Item;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ItemRepository extends JpaRepository<Item, Long> {
    
    List<Item> findByCollectionId(Long collectionId);

}
