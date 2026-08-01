import { User, IUser, UserRole } from "../models/user";
import { PipelineStage } from "mongoose";

async function createUser(data: Partial<IUser>) {
  return await User.create(data);
}

async function findByUsername(username: string) {
  return await User.findOne({ username });
}

async function editUser(id: string, updates: Partial<IUser>) {
  return await User.findByIdAndUpdate(id, updates, { new: true }).lean().exec();
}

async function listUsers<T = IUser>(pipeline: PipelineStage[]): Promise<T[]> {
  return User.aggregate<T>(pipeline).exec();
}

async function checkAdminExists() {
  return await User.findOne({ role: UserRole.ADMIN });
}

async function deleteUser(id: string) {
  return await User.findByIdAndDelete(id);
}

const exportObject = {
  createUser,
  findByUsername,
  editUser,
  listUsers,
  checkAdminExists,
  deleteUser,
};

export default exportObject;
