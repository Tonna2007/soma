// Package db — the one place that opens the Postgres pool.
// Scaffolding (Phase 2): the pool is real (pgx), the queries are not wired
// yet — handlers in the other internal packages return honest "not yet
// wired" errors until their tables and queries land with migrations 001–007.
package db

import (
	"context"
	"fmt"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

// Connect opens the pool from a DATABASE_URL. It never logs the URL and
// never connects as the owner role — the deploy gives the API the soma_app
// role (least privilege, §8) and migrations the soma_migrate role.
func Connect(ctx context.Context, databaseURL string) (*pgxpool.Pool, error) {
	if databaseURL == "" {
		return nil, fmt.Errorf("DATABASE_URL is not set")
	}
	cfg, err := pgxpool.ParseConfig(databaseURL)
	if err != nil {
		return nil, fmt.Errorf("parsing DATABASE_URL: %w", err)
	}
	// Pooled host, sslmode=require is enforced by the connection string
	// the deploy provides (Neon, §8). Never downgrade it here.
	cfg.MaxConns = 5
	cfg.MinConns = 1
	cfg.MaxConnLifetime = 30 * time.Minute
	pool, err := pgxpool.NewWithConfig(ctx, cfg)
	if err != nil {
		return nil, fmt.Errorf("opening pool: %w", err)
	}
	return pool, nil
}

// Ping checks the pool with a timeout. The /health handler uses this so a
// cold database answers in under 2s instead of hanging (§7).
func Ping(ctx context.Context, pool *pgxpool.Pool) error {
	ctx, cancel := context.WithTimeout(ctx, 2*time.Second)
	defer cancel()
	return pool.Ping(ctx)
}
