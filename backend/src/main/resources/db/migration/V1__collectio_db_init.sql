CREATE TABLE collectio_types (
    id   INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE collectios (
    id                 INTEGER PRIMARY KEY AUTOINCREMENT,
    name               TEXT NOT NULL,
    collectio_type_id  INTEGER NOT NULL,
    FOREIGN KEY (collectio_type_id) REFERENCES collectio_types(id)
);

CREATE TABLE items (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    name         TEXT NOT NULL,
    description  TEXT,
    collectio_id INTEGER NOT NULL,
    FOREIGN KEY (collectio_id) REFERENCES collectios(id)
);

CREATE TABLE attribute_definitions (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    key         TEXT NOT NULL UNIQUE,
    label       TEXT NOT NULL,
    description TEXT
);

CREATE TABLE collectio_type_attributes (
    id                      INTEGER PRIMARY KEY AUTOINCREMENT,
    collectio_type_id       INTEGER NOT NULL,
    attribute_definition_id INTEGER NOT NULL,
    required                INTEGER NOT NULL DEFAULT 0,
    display_order           INTEGER NOT NULL DEFAULT 0,
    label                   TEXT,
    FOREIGN KEY (collectio_type_id)      REFERENCES collectio_types(id),
    FOREIGN KEY (attribute_definition_id) REFERENCES attribute_definitions(id)
);

CREATE TABLE item_attributes (
    id                      INTEGER PRIMARY KEY AUTOINCREMENT,
    item_id                 INTEGER NOT NULL,
    attribute_definition_id INTEGER NOT NULL,
    value                   TEXT,
    FOREIGN KEY (item_id)                 REFERENCES items(id),
    FOREIGN KEY (attribute_definition_id) REFERENCES attribute_definitions(id)
);
