package me.klimek.collectio.api.controller;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import com.jayway.jsonpath.DocumentContext;
import com.jayway.jsonpath.JsonPath;

import me.klimek.collectio.domain.AttributeDefinition;
import me.klimek.collectio.domain.Collectio;
import me.klimek.collectio.domain.CollectioType;
import me.klimek.collectio.domain.Item;
import me.klimek.collectio.domain.ItemAttribute;
import me.klimek.collectio.repository.AttributeDefinitionRepository;
import me.klimek.collectio.repository.CollectioRepository;
import me.klimek.collectio.repository.CollectioTypeRepository;
import me.klimek.collectio.repository.ItemAttributeRepository;
import me.klimek.collectio.repository.ItemRepository;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
public class ItemControllerIntegrationTest {

    private static final String ERR_BLANK_NAME = "Item name cannot be empty";

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private CollectioTypeRepository collectioTypeRepository;

    @Autowired
    private CollectioRepository collectioRepository;

    @Autowired
    private ItemRepository itemRepository;

    @Autowired
    private ItemAttributeRepository itemAttributeRepository;

    @Autowired
    private AttributeDefinitionRepository attributeDefinitionRepository;

    private CollectioType collectioType;
    private AttributeDefinition genreDefinition;
    private AttributeDefinition developerDefinition;
    private AttributeDefinition publisherDefinition;
    private AttributeDefinition platformDefinition;
    private AttributeDefinition releaseYearDefinition;


// ================================================================================================
// Setup and Teardown
// ================================================================================================

    @BeforeEach
    void setUp() {
        collectioType = collectioTypeRepository.findByName("Video Games").orElseThrow();
        genreDefinition = attributeDefinitionRepository.findByKey("genre").orElseThrow();
        developerDefinition = attributeDefinitionRepository.findByKey("developer").orElseThrow();
        publisherDefinition = attributeDefinitionRepository.findByKey("publisher").orElseThrow();
        platformDefinition = attributeDefinitionRepository.findByKey("platform").orElseThrow();
        releaseYearDefinition = attributeDefinitionRepository.findByKey("release_year").orElseThrow();
    }


// ================================================================================================
// Validate GET methods
// ================================================================================================

    @Test
    void validateGetExistingItem() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Get Item Collectio", collectioType));
        Item item = itemRepository.save(
                new Item("First Item", null, collectio));

        mockMvc.perform(get("/api/items/{id}", item.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value(item.getName()));
    }

    @Test
    void validateGetItemsByCollectioId() throws Exception {
        Collectio filteredCollectio = collectioRepository.save(
                new Collectio("Filtered Collectio", collectioType));
        Item item1 = itemRepository.save(
                new Item("First Item", null, filteredCollectio));
        Item item2 = itemRepository.save(
                new Item("Second Item", null, filteredCollectio));

        Collectio otherCollectio = collectioRepository.save(
                new Collectio("Other Collectio", collectioType));
        itemRepository.save(new Item("Other Item", null, otherCollectio));

        MvcResult result = mockMvc.perform(get("/api/items")
                .param("collectioId", filteredCollectio.getId().toString()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andExpect(jsonPath("$.length()").value(2))
                .andReturn();

        List<String> itemNames = JsonPath.read(
                result.getResponse().getContentAsString(), "$[*].name");

        assertThat(itemNames).containsExactlyInAnyOrder(item1.getName(), item2.getName());
    }

    @Test
    void validateGetNonExistingItem() throws Exception {
        mockMvc.perform(get("/api/items/{id}", 0))
                .andExpect(status().isNotFound());
    }

    @Test
    void validateGetReturnsCollectioTypeId() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Get Item Type Id Collectio", collectioType));
        Item item = itemRepository.save(
                new Item("Item", null, collectio));

        mockMvc.perform(get("/api/items/{id}", item.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.collectio.collectioTypeId")
                        .value(collectioType.getId().intValue()));
    }

    @Test
    void validateGetReturnsAttributes() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Get Item Attributes Collectio", collectioType));
        Item item = itemRepository.save(
                new Item("Item With Attributes", null, collectio));
        itemAttributeRepository.save(
                new ItemAttribute(item, genreDefinition, "RPG"));
        itemAttributeRepository.save(
                new ItemAttribute(item, platformDefinition, "PC"));

        mockMvc.perform(get("/api/items/{id}", item.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.attributes").isArray())
                .andExpect(jsonPath("$.attributes.length()").value(2))
                .andExpect(jsonPath("$.attributes[?(@.key == 'genre')].value").value("RPG"))
                .andExpect(jsonPath("$.attributes[?(@.key == 'platform')].value").value("PC"));
    }

    @Test
    void validateGetItemReturnsEffectiveLabel() throws Exception {
        AttributeDefinition identifierDefinition = attributeDefinitionRepository
                .findByKey("identifier").orElseThrow();

        Collectio collectio = collectioRepository.save(
                new Collectio("Get Item Label Collectio", collectioType));
        Item item = itemRepository.save(
                new Item("Item With Identifier", null, collectio));
        itemAttributeRepository.save(
                new ItemAttribute(item, identifierDefinition, "CUSA00527"));

        mockMvc.perform(get("/api/items/{id}", item.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.attributes[?(@.key == 'identifier')].effectiveLabel")
                        .value("SKU / EAN"));
    }


// ================================================================================================
// Validate POST methods
// ================================================================================================

    @Test
    void validateCreateItem() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Create Valid Item Collectio", collectioType));

        String requestBody = """
                {
                    "name": "Test Item",
                    "description": "Test Description",
                    "collectioId": %d
                }
                """
                .formatted(collectio.getId());

        MvcResult result = mockMvc.perform(post("/api/items")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").exists())
                .andExpect(jsonPath("$.name").value("Test Item"))
                .andExpect(jsonPath("$.description").value("Test Description"))
                .andReturn();

        int id = JsonPath.read(result.getResponse().getContentAsString(), "$.id");
        Item item = itemRepository.findById(Long.valueOf(id)).orElseThrow();

        assertThat(item.getName()).isEqualTo("Test Item");
        assertThat(item.getDescription()).isEqualTo("Test Description");
    }

    @Test
    void validateCreateItemWithAttributes() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Create Item With Attributes Collectio", collectioType));

        String requestBody = loadJson("json/witcher3.json", collectio.getId());

         MvcResult result = mockMvc.perform(post("/api/items")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isOk())
                .andReturn();

       assertAttributesMatch(result.getResponse().getContentAsString(), requestBody, collectio.getId());
    }

    @Test
    void validateCreateItemWithInvalidData() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Create Invalid Item Collectio", collectioType));

        String requestBody = """
                {
                    "name": "   ",
                    "description": "Test Description",
                    "collectioId": %d
                }
                """
                .formatted(collectio.getId());

        mockMvc.perform(post("/api/items")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value(ERR_BLANK_NAME));
    }

    @Test
    void validateCreateItemForNonExistingCollectio() throws Exception {
        String requestBody = """
                {
                    "name": "Test Item",
                    "description": "Test Description",
                    "collectioId": 0
                }
                """;

        mockMvc.perform(post("/api/items")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isNotFound());
    }

    @Test
    void validateCreateItemWithInvalidAttribute() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Create Item Invalid Attribute Collectio", collectioType));

        String requestBody = """
                {
                    "name": "The Witcher 3",
                    "description": "An open-world RPG",
                    "collectioId": %d,
                    "attributes": [
                        {"attributeDefinitionId": 0, "value": "RPG"}
                    ]
                }
                """.formatted(collectio.getId());

        mockMvc.perform(post("/api/items")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isBadRequest());
    }


// ================================================================================================
// Validate PUT methods
// ================================================================================================

    @Test
    void validateUpdateItem() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Update Valid Item Collectio", collectioType));
        Item item = itemRepository.save(
                new Item("Old Name", "Original Item", collectio));

        String requestBody = """
                {
                    "name": "New Name",
                    "description": "Updated Item",
                    "collectioId": %d
                }
                """
                .formatted(collectio.getId());

        mockMvc.perform(put("/api/items/{id}", item.getId())
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("New Name"))
                .andExpect(jsonPath("$.description").value("Updated Item"));

        item = itemRepository.findById(item.getId()).orElseThrow();

        assertThat(item.getName()).isEqualTo("New Name");
        assertThat(item.getDescription()).isEqualTo("Updated Item");
    }

    @Test
    void validateUpdateItemWithAttributes() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Update Item With Attributes Collectio", collectioType));
        Item item = itemRepository.save(
                new Item("Old Name", "Original Item", collectio));

        List<ItemAttribute> attributes = new ArrayList<ItemAttribute>();
        attributes.add(itemAttributeRepository.save(
            new ItemAttribute(item, genreDefinition, "action")));
        attributes.add(itemAttributeRepository.save(
            new ItemAttribute(item, developerDefinition, "Small Dev Studio")));
        attributes.add(itemAttributeRepository.save(
            new ItemAttribute(item, publisherDefinition, "Big Publisher")));
        attributes.add(itemAttributeRepository.save(
            new ItemAttribute(item, platformDefinition, "arcade")));
        attributes.add(itemAttributeRepository.save(
            new ItemAttribute(item, releaseYearDefinition, "1983")));

        String requestBody = loadJson("json/witcher3.json", collectio.getId());

        MvcResult result = mockMvc.perform(put("/api/items/{id}", item.getId())
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isOk())
                .andReturn();

        assertAttributesMatch(result.getResponse().getContentAsString(), requestBody, collectio.getId());
    }

    @Test
    void validateUpdateNonExistingItem() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Update Missing Item Collectio", collectioType));

        String requestBody = """
                {
                    "name": "Updated Item",
                    "description": "Updated Description",
                    "collectioId": %d
                }
                """
                .formatted(collectio.getId());

        mockMvc.perform(put("/api/items/{id}", 0)
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isNotFound());
    }

    @Test
    void validateUpdateItemWithInvalidData() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Update Invalid Item Collectio", collectioType));
        Item item = itemRepository.save(
                new Item("Old Name", "Original Item", collectio));

        String requestBody = """
                {
                    "name": "   ",
                    "description": "Updated Item",
                    "collectioId": %d
                }
                """
                .formatted(collectio.getId());

        mockMvc.perform(put("/api/items/{id}", item.getId())
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value(ERR_BLANK_NAME));

        item = itemRepository.findById(item.getId()).orElseThrow();

        assertThat(item.getName()).isEqualTo("Old Name");
        assertThat(item.getDescription()).isEqualTo("Original Item");
    }

    @Test
    void validateUpdateItemForNonExistingCollectio() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Update Item Missing Collectio", collectioType));
        Item item = itemRepository.save(
                new Item("Test Item", "Test Description", collectio));

        String requestBody = """
                {
                    "name": "Test Item",
                    "description": "Test Description",
                    "collectioId": 0
                }
                """;

        mockMvc.perform(put("/api/items/{id}", item.getId())
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isNotFound());

        item = itemRepository.findById(item.getId()).orElseThrow();

        assertThat(item.getName()).isEqualTo("Test Item");
        assertThat(item.getDescription()).isEqualTo("Test Description");
        assertThat(item.getCollectio().getId()).isEqualTo(collectio.getId());
    }

    @Test
    void validateUpdateItemWithInvalidAttribute() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Update Item Invalid Attribute Collectio", collectioType));
        Item item = itemRepository.save(
                new Item("Test Item", "Test Description", collectio));

        String requestBody = """
                {
                    "name": "Test Item",
                    "description": "Test Description",
                    "collectioId": %d,
                    "attributes": [
                        {"attributeDefinitionId": 0, "value": "RPG"}
                    ]
                }
                """.formatted(collectio.getId());

        mockMvc.perform(put("/api/items/{id}", item.getId())
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isBadRequest());

        item = itemRepository.findById(item.getId()).orElseThrow();

        assertThat(item.getName()).isEqualTo("Test Item");
        assertThat(item.getDescription()).isEqualTo("Test Description");
    }


// ================================================================================================
// Validate DELETE methods
// ================================================================================================

    @Test
    void validateDeleteItem() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Delete Item Collectio", collectioType));
        Item item = itemRepository.save(
                new Item("To Be Deleted", null, collectio));

        mockMvc.perform(delete("/api/items/{id}", item.getId()))
                .andExpect(status().isOk());

        assertThat(itemRepository.findById(item.getId())).isEmpty();
    }

    @Test
    void validateDeleteNonExistingItem() throws Exception {
        mockMvc.perform(delete("/api/items/{id}", 0))
                .andExpect(status().isNotFound());
    }


// ================================================================================================
// Private helper methods
// ================================================================================================

    private String loadJson(String filename, Long collectioId) throws Exception {
        String content = new String(getClass().getClassLoader()
                .getResourceAsStream(filename)
                .readAllBytes());
        return content.replace("\"${collectioId}\"", collectioId.toString());
    }

    private void assertAttributesMatch(String responseJson, String requestJson, Long collectioId)
            throws Exception {
        DocumentContext request = JsonPath.parse(requestJson);
        DocumentContext response = JsonPath.parse(responseJson);

        assertThat(response.read("$.name", String.class))
                .isEqualTo(request.read("$.name", String.class));
        assertThat(response.read("$.description", String.class))
                .isEqualTo(request.read("$.description", String.class));
        assertThat(response.read("$.collectio.id", Long.class))
                .isEqualTo(collectioId);

        // Verify attributes were persisted correctly via repository
        int itemId = response.read("$.id");
        List<ItemAttribute> savedAttributes = itemAttributeRepository.findByItemId(Long.valueOf(itemId));
        List<Map<String, Object>> requestAttributes = request.read("$.attributes");
        assertThat(savedAttributes).hasSameSizeAs(requestAttributes);

        for (Map<String, Object> requestAttr : requestAttributes) {
            Integer attrId = (Integer) requestAttr.get("attributeDefinitionId");
            String  expectedValue = (String)  requestAttr.get("value");

            boolean found = savedAttributes.stream().anyMatch(saved ->
                    saved.getAttributeDefinition().getId().equals(Long.valueOf(attrId))
                    && saved.getValue().equals(expectedValue)
            );

            assertThat(found)
                    .as("Attribute with id %d and value '%s' not found in database", attrId, expectedValue)
                    .isTrue();
        }
    }

}
