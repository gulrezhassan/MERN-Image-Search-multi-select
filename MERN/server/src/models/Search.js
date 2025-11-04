import mongoose from 'mongoose';

const searchSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    term: { type: String, required: true, index: true }
  },
  { timestamps: true }
);

const Search = mongoose.model('Search', searchSchema);
export default Search;
