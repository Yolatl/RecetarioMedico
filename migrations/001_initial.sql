PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS schema_migrations (
    version INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    applied_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS patients (
    id TEXT PRIMARY KEY,
    legacy_id TEXT UNIQUE,
    given_name TEXT NOT NULL,
    surname TEXT NOT NULL,
    birth_date TEXT,
    sex TEXT CHECK (sex IN ('Masculino', 'Femenino') OR sex IS NULL),
    phone TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    source TEXT NOT NULL DEFAULT 'indexeddb:basedeDePersonas/personaE'
);

CREATE TABLE IF NOT EXISTS diagnoses (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS patient_diagnoses (
    patient_id TEXT NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    diagnosis_id TEXT NOT NULL REFERENCES diagnoses(id),
    first_recorded_at TEXT,
    last_recorded_at TEXT,
    PRIMARY KEY (patient_id, diagnosis_id)
);

CREATE TABLE IF NOT EXISTS medications (
    id TEXT PRIMARY KEY,
    legacy_id TEXT UNIQUE,
    commercial_name TEXT NOT NULL,
    generic_name TEXT,
    strength_presentation TEXT,
    standard_direction TEXT,
    duration TEXT,
    sales_status TEXT,
    mechanism TEXT,
    use_description TEXT,
    risks TEXT,
    active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_medications_commercial_name
    ON medications(commercial_name);

CREATE INDEX IF NOT EXISTS idx_medications_generic_name
    ON medications(generic_name);

CREATE TABLE IF NOT EXISTS encounters (
    id TEXT PRIMARY KEY,
    patient_id TEXT NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    encounter_at TEXT NOT NULL,
    diagnosis_summary TEXT,
    indication_summary TEXT,
    source TEXT NOT NULL DEFAULT 'indexeddb:basedeDePersonas/personaE',
    created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_encounters_patient_at
    ON encounters(patient_id, encounter_at);

CREATE TABLE IF NOT EXISTS prescriptions (
    id TEXT PRIMARY KEY,
    encounter_id TEXT REFERENCES encounters(id) ON DELETE SET NULL,
    patient_id TEXT REFERENCES patients(id) ON DELETE CASCADE,
    prescribed_at TEXT NOT NULL,
    indication_text TEXT,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS prescription_items (
    id TEXT PRIMARY KEY,
    prescription_id TEXT NOT NULL REFERENCES prescriptions(id) ON DELETE CASCADE,
    medication_id TEXT REFERENCES medications(id),
    legacy_medication_id TEXT,
    commercial_name TEXT,
    generic_name TEXT,
    presentation TEXT,
    direction TEXT,
    duration TEXT,
    sequence_number INTEGER NOT NULL DEFAULT 1
);

CREATE INDEX IF NOT EXISTS idx_prescription_items_prescription
    ON prescription_items(prescription_id, sequence_number);

CREATE TABLE IF NOT EXISTS vital_signs (
    id TEXT PRIMARY KEY,
    encounter_id TEXT REFERENCES encounters(id) ON DELETE SET NULL,
    patient_id TEXT REFERENCES patients(id) ON DELETE CASCADE,
    measured_at TEXT,
    systolic_mmhg INTEGER,
    diastolic_mmhg INTEGER,
    heart_rate_bpm INTEGER,
    temperature_c REAL,
    weight_kg REAL,
    height_m REAL,
    raw_value TEXT,
    source TEXT NOT NULL DEFAULT 'indexeddb:basedeSV/SignosV',
    created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_vital_signs_patient_measured
    ON vital_signs(patient_id, measured_at);

CREATE TABLE IF NOT EXISTS migration_rejections (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source_database TEXT NOT NULL,
    source_store TEXT NOT NULL,
    source_key TEXT,
    reason TEXT NOT NULL,
    source_payload TEXT,
    rejected_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS audit_log (
    id TEXT PRIMARY KEY,
    actor_id TEXT,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT,
    occurred_at TEXT NOT NULL,
    details TEXT
);

INSERT OR IGNORE INTO schema_migrations(version, name)
VALUES (1, 'initial normalized clinical schema');
