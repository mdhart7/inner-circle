class AllowAnonymousVotes < ActiveRecord::Migration[8.0]
  def change
    add_column :votes, :voter_token, :string unless column_exists?(:votes, :voter_token)

    add_index :votes, [ :post_id, :voter_token ],
              unique: true,
              where: "voter_token IS NOT NULL",
              name: "index_votes_on_post_id_and_voter_token",
              if_not_exists: true
  end
end
