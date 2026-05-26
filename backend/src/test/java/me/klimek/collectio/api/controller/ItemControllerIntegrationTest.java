package me.klimek.collectio.api.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import com.jayway.jsonpath.JsonPath;

import me.klimek.collectio.domain.Collectio;
import me.klimek.collectio.domain.Item;
import me.klimek.collectio.repository.CollectioRepository;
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
    private CollectioRepository collectioRepository;

    @Autowired
    private ItemRepository itemRepository;


// ================================================================================================
// Validate GET Methods
// ================================================================================================

    @Test
    void validateGetExistingItem() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Get Item Collectio"));
        Item item = itemRepository.save(
                new Item("First Item", null, collectio));

        mockMvc.perform(get("/api/items/{id}", item.getId()))
                .andExpect(status().isOk());
    }

    @Test
    void validateGetNonExistingItem() throws Exception {
        mockMvc.perform(get("/api/items/{id}", 0))
                .andExpect(status().isNotFound());
    }


// ================================================================================================
// Validate POST Methods
// ================================================================================================

    @Test
    void validateCreateItem() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Create Valid Item Collectio"));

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
    void validateCreateItemWithInvalidData() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Create Invalid Item Collectio"));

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


// ================================================================================================
// Validate PUT Methods
// ================================================================================================

    @Test
    void validateUpdateItem() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Update Valid Item Collectio"));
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
    void validateUpdateItemWithInvalidData() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Update Invalid Item Collectio"));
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
    void validateUpdateNonExistingItem() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Update Missing Item Collectio"));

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
    void validateUpdateItemForNonExistingCollectio() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Update Item Missing Collectio"));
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


// ================================================================================================
// Validate DELETE Methods
// ================================================================================================

    @Test
    void validateDeleteItem() throws Exception {
        Collectio collectio = collectioRepository.save(
                new Collectio("Delete Item Collectio"));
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

}
