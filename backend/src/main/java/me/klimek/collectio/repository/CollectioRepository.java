package me.klimek.collectio.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import me.klimek.collectio.domain.Collectio;

public interface CollectioRepository extends JpaRepository<Collectio, Long> {
}
