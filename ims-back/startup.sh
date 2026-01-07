#!/bin/sh

export DATABASE_URL="postgresql://imsusr:qaws4321@localhost:5432/ims"
uvicorn main:app --reload
