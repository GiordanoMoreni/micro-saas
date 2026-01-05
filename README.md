# Micro SaaS - Goal Tracker

Un'applicazione SaaS minimale per tracciare obiettivi e progresso con log giornalieri. Costruita con Next.js, Supabase e TypeScript strict.

## Value Proposition

Micro SaaS è un tracker di obiettivi focalizzato sulla semplicità e sull'efficacia. Ti permette di:
- Definire obiettivi con target numerici opzionali
- Registrare progresso quotidiano con log giornalieri
- Visualizzare andamento settimanale e percentuali di completamento
- Monitorare tutto in una dashboard centrale

Nessuna complessità inutile, solo gli strumenti essenziali per tracciare ciò che conta.

## Features

### Gestione Obiettivi
- Creazione, modifica ed eliminazione obiettivi
- Titolo, descrizione e valori target opzionali
- Progress bar per visualizzare il completamento
- Interfaccia pulita senza modali pesanti

### Log Giornalieri
- Un log per giorno per obiettivo (garantito a livello database)
- Valore numerico e note opzionali
- Validazione client e server-side
- Edit e delete inline

### Analytics e Progresso
- Dashboard con overview settimana corrente
- Aggregazioni settimanali automatiche
- Percentuali di completamento calcolate
- Visualizzazioni semplici senza librerie pesanti

### Sicurezza e Privacy
- Autenticazione completa con Supabase Auth
- Row Level Security (RLS) per isolamento dati per utente
- Tutte le query eseguite server-side
- Type safety end-to-end con TypeScript strict

## Stack Tecnologico

### Frontend
- **Next.js 14** - App Router, Server Components, Server Actions
- **React 18** - UI library
- **TypeScript** - Strict mode, type safety completa
- **CSS** - Styling inline, nessuna libreria CSS

### Backend & Database
- **Supabase** - PostgreSQL database, Authentication, Row Level Security
- **PostgreSQL** - Database relazionale con constraint e indici ottimizzati

### Architettura
- **Server-first** - Rendering lato server per performance e SEO
- **Type-safe queries** - TypeScript types generati dal database schema
- **RLS policies** - Sicurezza a livello database
- **Server Actions** - Mutazioni dati senza API routes esplicite

## Screenshots

> **Nota:** Aggiungi screenshot dell'applicazione qui una volta pronta per il deployment.

- Dashboard con overview settimana
- Lista obiettivi con progress bar
- Dettaglio obiettivo con log giornalieri
- Form di creazione/modifica

## Setup

### Prerequisiti

- Node.js 18+ 
- npm o yarn
- Account Supabase ([supabase.com](https://supabase.com))

### Installazione

1. **Clona il repository**
   ```bash
   git clone <repository-url>
   cd micro-saas
   ```

2. **Installa le dipendenze**
   ```bash
   npm install
   ```

3. **Configura le variabili d'ambiente**
   ```bash
   cp env.example .env.local
   ```
   
   Edita `.env.local` e aggiungi le tue credenziali Supabase:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Configura il database**
   
   Vai al SQL Editor nel tuo progetto Supabase ed esegui nell'ordine:
   - `supabase/schema.sql` - Crea tabelle, indici e RLS policies
   - `supabase/migration_logs_daily.sql` - Aggiunge supporto log giornalieri
   
   Verifica che tutte le tabelle, constraint, indici e policy siano stati creati correttamente.

5. **Avvia il server di sviluppo**
   ```bash
   npm run dev
   ```
   
   L'applicazione sarà disponibile su [http://localhost:3000](http://localhost:3000)

### Build per produzione

```bash
npm run build
npm start
```

## Struttura del Progetto

```
├── app/                    # Next.js App Router
│   ├── dashboard/         # Dashboard principale
│   ├── goals/             # Gestione obiettivi
│   │   └── [id]/         # Dettaglio obiettivo con log
│   ├── login/             # Autenticazione
│   └── signup/            # Registrazione
├── lib/
│   ├── queries/           # Query server-side type-safe
│   │   ├── goals.ts      # CRUD obiettivi
│   │   ├── logs.ts       # CRUD log
│   │   ├── analytics.ts  # Aggregazioni e progresso
│   │   └── dashboard.ts  # Dati dashboard
│   └── supabase/          # Client Supabase
│       ├── client.ts     # Browser client
│       ├── server.ts     # Server client
│       └── middleware.ts # Middleware per auth
├── supabase/              # Schema database
│   ├── schema.sql        # Schema iniziale
│   └── migration_logs_daily.sql
├── types/                 # TypeScript types
│   └── database.ts       # Types generati dal database
└── middleware.ts          # Next.js middleware per session refresh
```

## Architettura

### Server-First Design
Tutte le pagine sono Server Components di default. I Client Components sono utilizzati solo quando necessario (form, interazioni utente).

### Sicurezza
- **RLS (Row Level Security)**: Ogni utente vede e modifica solo i propri dati
- **Server-side validation**: Tutte le validazioni sono duplicate server-side
- **Type safety**: TypeScript strict mode previene errori runtime
- **No client-side secrets**: Tutte le operazioni sensibili lato server

### Performance
- **Server rendering**: Contenuto renderizzato lato server
- **Efficient queries**: Indici ottimizzati per query comuni
- **Minimal JavaScript**: Solo il necessario viene inviato al client
- **No external chart libraries**: Visualizzazioni con CSS puro

## Database Schema

Vedi `supabase/README.md` per dettagli completi sullo schema database.

### Tabelle principali
- **goals**: Obiettivi utente (title, description, target_value, current_value)
- **logs**: Log giornalieri (value, notes, log_date) con constraint univoco per giorno

### Caratteristiche
- Constraint univoco per garantire un log per giorno per obiettivo
- Indici per performance su query comuni
- Trigger per auto-update timestamp
- RLS policies per sicurezza per utente

## Sviluppo

### Script disponibili

- `npm run dev` - Server di sviluppo
- `npm run build` - Build produzione
- `npm start` - Avvia server produzione
- `npm run lint` - Linting

### Type Safety

Il progetto usa TypeScript strict mode. I types del database sono definiti manualmente in `types/database.ts` e devono essere mantenuti allineati con lo schema SQL.

## Licenza

Questo progetto è fornito "as-is" per scopi educativi e di sviluppo.
