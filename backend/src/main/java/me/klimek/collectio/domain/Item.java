package me.klimek.collectio.domain;

import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;

@Entity
@Table(name = "items")
public class Item {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(length = 2000)
    private String description;

    @ManyToOne(optional = false)
    @JoinColumn(name = "collectio_id")
    private Collectio collectio;

    @JsonIgnore
    @OneToMany(mappedBy = "item", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ItemAttribute> attributes = new ArrayList<>();


    public Item() {
    }

    public Item(String name, String description, Collectio collectio) {
        this.name = name;
        this.description = description;
        this.collectio = collectio;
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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Collectio getCollectio() {
        return collectio;
    }

    public void setCollectio(Collectio collectio) {
        this.collectio = collectio;
    }

    public List<ItemAttribute> getAttributes() {
        return attributes;
    }

}
