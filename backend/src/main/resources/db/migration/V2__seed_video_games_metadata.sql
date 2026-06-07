-- Collection type
INSERT INTO collectio_types (name) VALUES ('Video Games');

-- Attribute definitions (label is the default, type-neutral name)
INSERT INTO attribute_definitions (key, label, description) VALUES
    ('franchise',         'Series / Franchise', 'The series or franchise the game belongs to'),
    ('genre',             'Genre',              'The primary genre of the game'),
    ('developer',         'Developer',          'The studio that developed the game'),
    ('publisher',         'Publisher',          'The company that published the game'),
    ('platform',          'Platform',           'The platform or system the game is played on'),
    ('release_year',      'Release Year',       'The year the game was released'),
    ('release_month',     'Release Month',      'The month the game was released'),
    ('release_day',       'Release Day',        'The day the game was released'),
    ('identifier',        'Identifier',         'A unique identifier or product code for this item'),
    ('edition',           'Edition',            'The edition or version of the game'),
    ('region',            'Region',             'The region this copy was released in'),
    ('box_language',      'Language on Box',    'The language(s) printed on the box'),
    ('completeness',      'Completeness',       'Whether the item is loose, boxed, complete or sealed'),
    ('condition',         'Condition',          'The physical condition of the item'),
    ('metacritic_url',    'Metacritic URL',     'Link to the Metacritic page for this game'),
    ('mobygames_url',     'MobyGames URL',      'Link to the MobyGames profile for this game'),
    ('completion_status', 'Completion Status',  'Your personal progress with this game'),
    ('notes',             'Notes',              'Any additional free-text notes about this item');

-- Link attributes to Video Games type
INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'franchise'),
       0, 1, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'genre'),
       1, 2, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'developer'),
       1, 3, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'publisher'),
       1, 4, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'platform'),
       1, 5, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'release_year'),
       1, 6, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'release_month'),
       0, 7, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'release_day'),
       0, 8, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'identifier'),
       0, 9, 'SKU / EAN';

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'edition'),
       0, 10, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'region'),
       0, 11, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'box_language'),
       0, 12, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'completeness'),
       0, 13, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'condition'),
       0, 14, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'metacritic_url'),
       0, 15, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'mobygames_url'),
       0, 16, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'completion_status'),
       0, 17, NULL;

INSERT INTO collectio_type_attributes (collectio_type_id, attribute_definition_id, required, display_order, label)
SELECT (SELECT id FROM collectio_types WHERE name = 'Video Games'),
       (SELECT id FROM attribute_definitions WHERE key = 'notes'),
       0, 18, NULL;
