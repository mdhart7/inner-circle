# == Schema Information
#
# Table name: votes
#
#  id          :bigint           not null, primary key
#  vote_type   :string
#  voter_token :string
#  created_at  :datetime         not null
#  updated_at  :datetime         not null
#  post_id     :integer
#  user_id     :integer
#
# Indexes
#
#  index_votes_on_post_id_and_user_id      (post_id,user_id) UNIQUE
#  index_votes_on_post_id_and_voter_token  (post_id,voter_token) UNIQUE
#
# A vote belongs to a logged-in user, or to an anonymous browser (voter_token)
# when the person voted from a shared link without logging in.
class Vote < ApplicationRecord
  belongs_to :post
  belongs_to :user, optional: true

  validates :vote_type, inclusion: { in: [ "yes", "no" ] }
  validates :user_id, uniqueness: { scope: :post_id }, allow_nil: true
  validates :voter_token, uniqueness: { scope: :post_id }, allow_nil: true
  validate :user_or_voter_token_present

  private

  def user_or_voter_token_present
    errors.add(:base, "Vote needs a voter") if user_id.blank? && voter_token.blank?
  end
end
