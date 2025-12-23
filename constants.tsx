
import { RoomType, RoomStatus, UserRole, BookingStatus, Room, Booking, User, Staff } from './types';

export const MOCK_ROOMS: Room[] = [
  { id: '1', number: '101', type: RoomType.STANDARD, price: 120, status: RoomStatus.AVAILABLE, amenities: ['WiFi', 'TV', 'AC'], imageUrl: 'https://picsum.photos/seed/room1/800/600' },
  { id: '2', number: '102', type: RoomType.STANDARD, price: 120, status: RoomStatus.OCCUPIED, amenities: ['WiFi', 'TV', 'AC'], imageUrl: 'https://picsum.photos/seed/room2/800/600' },
  { id: '3', number: '201', type: RoomType.DELUXE, price: 250, status: RoomStatus.AVAILABLE, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Sea View'], imageUrl: 'https://picsum.photos/seed/room3/800/600' },
  { id: '4', number: '202', type: RoomType.DELUXE, price: 250, status: RoomStatus.CLEANING, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Sea View'], imageUrl: 'https://picsum.photos/seed/room4/800/600' },
  { id: '5', number: '301', type: RoomType.SUITE, price: 500, status: RoomStatus.AVAILABLE, amenities: ['WiFi', 'TV', 'AC', 'Private Pool', 'Butler Service'], imageUrl: 'https://picsum.photos/seed/room5/800/600' },
];

export const MOCK_USERS: User[] = [
  { id: 'admin-1', name: 'James Wilson', email: 'admin@grandhorizon.com', role: UserRole.ADMIN, avatar: 'https://picsum.photos/seed/admin/200' },
  { id: 'staff-1', name: 'Sarah Parker', email: 'sarah@grandhorizon.com', role: UserRole.STAFF, avatar: 'https://picsum.photos/seed/staff/200' },
  { id: 'guest-1', name: 'John Doe', email: 'john@example.com', role: UserRole.GUEST, avatar: 'https://picsum.photos/seed/guest/200' },
];

export const MOCK_BOOKINGS: Booking[] = [
  { id: 'b-1', guestId: 'guest-1', guestName: 'John Doe', roomId: '2', roomNumber: '102', checkIn: '2024-05-20', checkOut: '2024-05-25', totalAmount: 600, status: BookingStatus.CHECKED_IN, createdAt: '2024-05-10' },
  { id: 'b-2', guestId: 'guest-2', guestName: 'Emily Clark', roomId: '3', roomNumber: '201', checkIn: '2024-06-01', checkOut: '2024-06-05', totalAmount: 1000, status: BookingStatus.CONFIRMED, createdAt: '2024-05-15' },
];

export const MOCK_STAFF: Staff[] = [
  { id: 's1', name: 'Alice Cooper', role: 'Receptionist', email: 'alice@hms.com', shift: 'Morning' },
  { id: 's2', name: 'Bob Smith', role: 'Housekeeping', email: 'bob@hms.com', shift: 'Evening' },
  { id: 's3', name: 'Charlie Davis', role: 'Manager', email: 'charlie@hms.com', shift: 'Day' },
];
