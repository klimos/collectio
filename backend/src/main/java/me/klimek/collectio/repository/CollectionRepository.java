package me.klimek.collectio.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import me.klimek.collectio.domain.Collection;

public interface CollectionRepository extends JpaRepository<Collection, Long> {
}
