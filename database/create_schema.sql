-- DO $$
-- BEGIN
--     IF NOT EXISTS (
--         SELECT 1
--         FROM information_schema.schemata
--         WHERE schema_name = 'ims'
--     ) THEN
--         EXECUTE 'CREATE SCHEMA ims';
--     END IF;
-- END
-- $$;

CREATE SCHEMA public;

-- CREATE TABLE IF NOT EXISTS public.customer (
--     id serial PRIMARY KEY,  -- automatically indexed
--     name VARCHAR (200) NOT NULL,
--     address_id INT,
--     abn INT,
--     CONSTRAINT fk_address FOREIGN KEY (address_id)
--       REFERENCES address(address_id)
-- );

CREATE TABLE IF NOT EXISTS public.product (
    id serial PRIMARY KEY,  -- automatically indexed
    name VARCHAR (200) NOT NULL,
    description VARCHAR (600),
    quantity Integer DEFAULT 0,
    price Float DEFAULT 0.0
);

CREATE TABLE IF NOT EXISTS public.user (
    id serial PRIMARY KEY,  -- automatically indexed
    name VARCHAR (100) NOT NULL,
    role Integer DEFAULT 0,
    email VARCHAR (200) NOT NULL,
    password VARCHAR (400) NOT NULL
);


GRANT ALL ON SCHEMA public TO imsusr;
GRANT ALL ON TABLE public.product TO imsusr;
GRANT ALL ON SEQUENCE public.product_id_seq TO imsusr;
GRANT ALL ON TABLE public.user TO imsusr;
GRANT ALL ON SEQUENCE public.user_id_seq TO imsusr;
