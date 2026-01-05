# Database Schema

## Setup

1. Vai al SQL Editor nel tuo progetto Supabase
2. Esegui il file `schema.sql` completo
3. Esegui il file `migration_logs_daily.sql` per aggiungere il supporto ai log giornalieri
4. Verifica che le tabelle, indici, constraint e policy RLS siano state create correttamente

## Struttura

### Tabelle

- **goals**: Obiettivi dell'utente
  - `id`: UUID (primary key)
  - `user_id`: UUID (foreign key → auth.users)
  - `title`: Titolo dell'obiettivo
  - `description`: Descrizione opzionale
  - `target_value`: Valore target (opzionale)
  - `current_value`: Valore corrente (default: 0)
  - `created_at`: Timestamp di creazione
  - `updated_at`: Timestamp di ultimo aggiornamento (auto-update)

- **logs**: Log/entrate associate agli obiettivi
  - `id`: UUID (primary key)
  - `goal_id`: UUID (foreign key → goals, CASCADE delete)
  - `user_id`: UUID (foreign key → auth.users)
  - `value`: Valore numerico del log
  - `notes`: Note opzionali
  - `log_date`: Data del log (DATE, un log per giorno per obiettivo)
  - `created_at`: Timestamp di creazione

### Sicurezza (RLS)

Row Level Security è abilitato su entrambe le tabelle con policy che garantiscono:
- Gli utenti possono vedere solo i propri record
- Gli utenti possono inserire solo record con il proprio `user_id`
- Gli utenti possono aggiornare solo i propri record
- Gli utenti possono eliminare solo i propri record

Tutte le policy utilizzano `auth.uid()` per verificare l'identità dell'utente autenticato.

## Indici e Constraint

Sono stati creati indici per ottimizzare le query più comuni:
- `goals_user_id_idx`: Per filtrare goals per utente
- `logs_goal_id_idx`: Per filtrare logs per goal
- `logs_user_id_idx`: Per filtrare logs per utente
- `logs_created_at_idx`: Per ordinare logs per timestamp (DESC)
- `logs_log_date_idx`: Per ordinare logs per data (DESC)

**Constraint univoco:**
- `logs_goal_id_log_date_unique_idx`: Garantisce un solo log per giorno per obiettivo (UNIQUE su goal_id + log_date)

