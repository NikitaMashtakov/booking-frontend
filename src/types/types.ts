export type Booking = {
  _id: string;
  guest: User;
  property: Property;
  host: User;
  status: string;
  checkIn: string;
  checkOut: string;
  totalPrice: number;
  payment: {
    status: string;
  };
};

export type User = {
  _id: string;
  name: string;
  profilePhoto: [string];
};

export type Property = {
  _id: string;
  title: string;
  geo: { country: string; city: string; address?: string };
  host: User;
  price: number;
};
