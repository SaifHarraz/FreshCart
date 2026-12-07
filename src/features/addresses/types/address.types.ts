import type { z } from "zod";
import type { addAddressSchema } from "../schemas/address.schema";

export type AddAddressFormValues = z.infer<typeof addAddressSchema>;

export type SavedAddress = {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  isDefault?: boolean;
};

export type AddressesPageProps = { addresses: SavedAddress[] };
