package me.klimek.collectio.domain;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "collectios")
public class Collectio {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @ManyToOne(optional = false)
    @JoinColumn(name = "collectio_type_id")
    private CollectioType collectioType;

    @JsonIgnore
    @OneToMany(mappedBy = "collectio", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Item> items = new ArrayList<>();


    public Collectio() {
    }

    public Collectio(String name, CollectioType collectioType) {
        this.name = name;
        this.collectioType = collectioType;
    }


    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public CollectioType getCollectioType() {
        return collectioType;
    }

    public void setCollectioType(CollectioType collectioType) {
        this.collectioType = collectioType;
    }

    public List<Item> getItems() {
        return items;
    }

}
