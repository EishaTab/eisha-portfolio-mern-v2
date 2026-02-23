import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
const S = new mongoose.Schema({ email: { type: String, required: true, unique: true, lowercase: true }, password: { type: String, required: true }, role: { type: String, enum: ['admin','visitor'], default: 'visitor' } }, { timestamps: true })
S.pre('save', async function(next) { if (!this.isModified('password')) return next(); this.password = await bcrypt.hash(this.password, 12); next() })
S.methods.comparePassword = function(p) { return bcrypt.compare(p, this.password) }
export default mongoose.models.User || mongoose.model('User', S)
