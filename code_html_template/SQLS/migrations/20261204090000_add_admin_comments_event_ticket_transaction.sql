-- Admin-only free-text notes on sold tickets (event_ticket_transaction).
-- Mirrors Liquibase changelog 20261204090000_add_admin_comments_event_ticket_transaction.xml.
-- Safe to run twice.

ALTER TABLE public.event_ticket_transaction
    ADD COLUMN IF NOT EXISTS admin_comments character varying(2000);

COMMENT ON COLUMN public.event_ticket_transaction.admin_comments IS
    'Admin-only free-text notes (not a status substitute)';
