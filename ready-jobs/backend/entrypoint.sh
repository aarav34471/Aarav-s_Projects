#!/bin/sh

set -e

if [ "$DATABASE" = "postgres" ]
then
    echo "Waiting for postgres..."

    while ! nc -z $SQL_HOST $SQL_PORT; do
      sleep 0.5
    done

    echo "PostgreSQL started"
fi

# Apply Django migrations before syncing models that reference their tables.
python manage.py migrate --noinput
python manage.py migrate --run-syncdb --noinput
python manage.py collectstatic --noinput

if [ "$SEED_DATABASE" = "1" ]; then
    python manage.py seed
fi

exec "$@"
