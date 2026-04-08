import { Connection, Model } from "mongoose";
import { UserSchema, IUser } from "../../modules/user/user.schema";
import { PatientSchema, IPatient } from "../../modules/patient/patient.schema";

export interface TenantModels {
  User: Model<IUser>;
  Patient: Model<IPatient>;
}

export function getTenantModels(connection: Connection): TenantModels {
  const User =
    (connection.models.User as Model<IUser>) ||
    connection.model<IUser>("User", UserSchema);

  const Patient =
    (connection.models.Patient as Model<IPatient>) ||
    connection.model<IPatient>("Patient", PatientSchema);

  return {
    User,
    Patient,
  };
}