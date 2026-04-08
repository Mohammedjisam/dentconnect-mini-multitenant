export interface Patient {
  id: string;
  fullName: string;
  age: number;
  gender: "male" | "female" | "other";
  phone: string;
  address: string;
}

export interface CreatePatientPayload {
  fullName: string;
  age: number;
  gender: "male" | "female" | "other";
  phone: string;
  address: string;
}