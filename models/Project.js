import mongoose from 'mongoose'
const S = new mongoose.Schema({ title: { type: String, required: true }, description: { type: String, required: true }, techStack: { type: [String], default: [] }, liveUrl: String, githubUrl: String, order: { type: Number, default: 0 }, featured: { type: Boolean, default: false } }, { timestamps: true })
export default mongoose.models.Project || mongoose.model('Project', S)
