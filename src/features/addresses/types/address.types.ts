import type { z } from "zod";
import type { addAddressSchema } from "../schemas/address.schema";

export type AddAddressFormValues = z.infer<typeof addAddressSchema>;

export type Address = {
  _id: string;
  name: string;
  city: string;
  details: string;
  phone: string;
};

export type AddressesResponse = {
  results: number;
  status: "success";
  message?: string;
  data: Address[];
};

export type AddressesPageProps = { addresses: Address[] };
