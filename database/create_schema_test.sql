-- DO $$
-- BEGIN
--     IF NOT EXISTS (
--         SELECT 1
--         FROM information_schema.schemata
--         WHERE schema_name = 'ims_test'
--     ) THEN
--         EXECUTE 'CREATE SCHEMA ims_test';
--     END IF;
-- END
-- $$;

CREATE SCHEMA ims_test

-- CREATE TABLE IF NOT EXISTS ims.customer (
--     id serial PRIMARY KEY,  -- automatically indexed
--     name VARCHAR (200) NOT NULL,
--     address_id INT,
--     abn INT,
--     CONSTRAINT fk_address FOREIGN KEY (address_id)
--       REFERENCES address(address_id)
-- );

    CREATE TABLE IF NOT EXISTS product (
        id serial PRIMARY KEY,  -- automatically indexed
        name VARCHAR (200) NOT NULL,
        description VARCHAR (600),
        quantity Integer DEFAULT 0,
        price Float DEFAULT 0.0
    );


GRANT ALL ON SCHEMA ims_test TO imsusr_test;
GRANT ALL ON TABLE ims_test.product TO imsusr_test;
GRANT ALL ON SEQUENCE ims_test.product_id_seq TO imsusr_test;
