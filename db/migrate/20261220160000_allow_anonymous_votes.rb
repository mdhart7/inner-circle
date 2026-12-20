# Plain SQL, run outside a wrapping transaction, so it works the same through
# Neon's connection pooler and can be re-run safely.
class AllowAnonymousVotes < ActiveRecord::Migration[8.0]
  disable_ddl_transaction!

  def up
    execute "ALTER TABLE votes ADD COLUMN IF NOT EXISTS voter_token varchar"
    execute <<~SQL
      CREATE UNIQUE INDEX IF NOT EXISTS index_votes_on_post_id_and_voter_token
      ON votes (post_id, voter_token) WHERE voter_token IS NOT NULL
    SQL
  end

  def down
    execute "DROP INDEX IF EXISTS index_votes_on_post_id_and_voter_token"
    execute "ALTER TABLE votes DROP COLUMN IF EXISTS voter_token"
  end
end
