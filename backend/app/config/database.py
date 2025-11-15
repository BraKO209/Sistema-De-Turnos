from databases import Database

DATABASE_URL = "mysql+aiomysl://root:admin@localhost:3306/turnos_clinica_db"

db = Database(DATABASE_URL)