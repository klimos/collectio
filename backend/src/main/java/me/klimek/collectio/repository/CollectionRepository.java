package me.klimek.collectio.repository;

import me.klimek.collectio.domain.Collection;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CollectionRepository extends JpaRepository<Collection, Long> {
}
