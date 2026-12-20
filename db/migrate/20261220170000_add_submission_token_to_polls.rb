# Plain SQL, run outside a wrapping transaction, so it works the same through
# Neon's connection pooler and can be re-run safely.
class AddSubmissionTokenToPolls < ActiveRecord::Migration[8.0]
  disable_ddl_transaction!

  def up
    execute "ALTER TABLE polls ADD COLUMN IF NOT EXISTS submission_token varchar"
    execute <<~SQL
      CREATE UNIQUE INDEX IF NOT EXISTS index_polls_on_user_id_and_submission_token
      ON polls (user_id, submission_token) WHERE submission_token IS NOT NULL
    SQL
  end

  def down
    execute "DROP INDEX IF EXISTS index_polls_on_user_id_and_submission_token"
    execute "ALTER TABLE polls DROP COLUMN IF EXISTS submission_token"
  end
end
