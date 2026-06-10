package me.klimek.collectio.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "item_attributes")
public class ItemAttribute {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne(optional = false)
    @JoinColumn(name = "item_id")
    private Item item;

    @ManyToOne(optional = false)
    @JoinColumn(name = "attribute_definition_id")
    private AttributeDefinition attributeDefinition;

    @Column
    private String value;


    public ItemAttribute() {}


    public ItemAttribute(Item item, AttributeDefinition attributeDefinition, String value) {
        this.item = item;
        this.attributeDefinition = attributeDefinition;
        this.value = value;
    }

    public Long getId() {
        return id;
    }

    public Item getItem() {
        return item;
    }

    public AttributeDefinition getAttributeDefinition() {
        return attributeDefinition;
    }

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }

}

