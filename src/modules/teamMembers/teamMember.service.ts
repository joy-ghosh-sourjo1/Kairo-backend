import { ApiError } from "../../utils/api-error.js";
import {
  addUserManager,
  checkPermisions,
  createUser,
  createUserWithPreviousData,
  GetCurrentUser,
  getManagers,
  getTeamMembersByManager,
  isAlreadyExists,
  updateTeamMember,
} from "./teamMember.repository.js";

interface TeamMemberType {
  name: string;
  email: string;
  phone_number: string;
  dept: string;
  designation: string;
  is_active: boolean;
  photo_url: string;
}

export async function Addmember(manager_id: string, NewTeamMemberData: TeamMemberType) {
  const UsercheckPermission = async (manager_id: string) => {
    const HasPermission = await checkPermisions(manager_id);
    if (!HasPermission?.has_dashboard_access) {
      throw new ApiError({ statusCode: 403, message: "You do not have permission" });
    }
  };
  await UsercheckPermission(manager_id);

  const email = NewTeamMemberData.email.trim().toLowerCase();
  const currentUser = await GetCurrentUser(manager_id);
  if (email === currentUser.email.toLowerCase()) {
    throw new ApiError({ statusCode: 400, message: "You can't add yourself as a team member" });
  }

  const isAlreadyExistsService = await isAlreadyExists(email);

  if (isAlreadyExistsService) {
    const links = await getManagers(isAlreadyExistsService.id);
    if (links.some((l) => String(l.manager_id) === String(manager_id))) {
      throw new ApiError({ statusCode: 409, message: "Already in your team" });
    }
    if (links.length >= 2) {
      throw new ApiError({ statusCode: 409, message: "User already has 2 managers" });
    }

    const myManagers = await getManagers(manager_id);
    if (myManagers.some((l) => String(l.manager_id) === String(isAlreadyExistsService.id))) {
      throw new ApiError({ statusCode: 409, message: "You can't add your own manager" });
    }

    const isPrimary = !links.some((l) => l.is_primary);
    await createUserWithPreviousData(isAlreadyExistsService.id, manager_id, isPrimary);

    return { ...isAlreadyExistsService, is_active: true, manager_id };
  }

  const NewUser = await createUser({ ...NewTeamMemberData, email, is_active: true });
  await addUserManager(NewUser.id, manager_id);
  return { ...NewUser, manager_id };
}

export async function Editmember(manager_id: string, member_id: string, changes: Record<string, unknown>) {
  const permission = await checkPermisions(manager_id);
  if (!permission?.has_dashboard_access) {
    throw new ApiError({ statusCode: 403, message: "You do not have permission" });
  }
  const allowedFields = ["name", "email", "phone_number", "dept", "designation", "photo_url", "is_active"] as const;
  const updates: Record<string, unknown> = {};
  for (const field of allowedFields) {
    if (changes[field] !== undefined) updates[field] = changes[field];
  }
  if (Object.keys(updates).length === 0) {
    throw new ApiError({ statusCode: 400, message: "No valid fields provided to update" });
  }
  const member = await updateTeamMember(manager_id, member_id, updates);
  if (!member) throw new ApiError({ statusCode: 404, message: "Team member not found" });
  return member;
}

export async function GetAllMembers(manager_id: string) {
  const permission = await checkPermisions(manager_id);
  if (!permission?.has_dashboard_access) {
    throw new ApiError({ statusCode: 403, message: "You do not have permission" });
  }
  return getTeamMembersByManager(manager_id);
}
