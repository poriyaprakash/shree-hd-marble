CREATE INDEX security_events_recent ON security_events(occurred_at DESC, id DESC);
GRANT SELECT (id, event, occurred_at) ON security_events TO marble_app;
