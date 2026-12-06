-- Optional buyer notes on manual payment checkout (manual_payment_request).
-- Mirrors Liquibase changelog 20261204143000_add_buyer_notes_manual_payment_request.xml.
-- Safe to run twice. Distinct from event_ticket_transaction.admin_comments.

ALTER TABLE public.manual_payment_request
    ADD COLUMN IF NOT EXISTS buyer_notes character varying(1000);

COMMENT ON COLUMN public.manual_payment_request.buyer_notes IS
    'Optional notes from the buyer at manual-payment checkout (public to organizers; not admin-only)';
