class AddSubmissionTokenToPolls < ActiveRecord::Migration[8.0]
  def change
    add_column :polls, :submission_token, :string unless column_exists?(:polls, :submission_token)

    add_index :polls, [ :user_id, :submission_token ],
              unique: true,
              where: "submission_token IS NOT NULL",
              name: "index_polls_on_user_id_and_submission_token",
              if_not_exists: true
  end
end
