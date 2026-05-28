import mongoose from 'mongoose';

const searchHistorySchema = new mongoose.Schema(
  {
    city: { type: String, required: true, trim: true },
    country: { type: String, default: '' },
    lat: Number,
    lon: Number,
    searchedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

searchHistorySchema.statics.addSearch = async function (data) {
  const entry = await this.create(data);
  const count = await this.countDocuments();
  if (count > 20) {
    const oldest = await this.find().sort({ searchedAt: 1 }).limit(count - 20);
    const ids = oldest.map((doc) => doc._id);
    await this.deleteMany({ _id: { $in: ids } });
  }
  return entry;
};

export default mongoose.model('SearchHistory', searchHistorySchema);