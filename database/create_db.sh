DB_NAME=$1

if ! psql -U postgres -tAc "SELECT 1 FROM pg_database WHERE datname='${DB_NAME}'" | grep -q 1; then
    createdb -U postgres "$DB_NAME"
    echo "Database '$DB_NAME' created."
else
    echo "Database '$DB_NAME' already exists."
fi