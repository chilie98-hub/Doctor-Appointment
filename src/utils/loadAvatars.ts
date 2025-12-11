// src/utils/loadAvatars.ts

// Map of local doctor avatars.
// 👇 Change these paths to match your actual files later.
export const doctorAvatars: Record<number, any> = {
  1: require('../assets/DoctorImage.png'),
  2: require('../assets/DoctorImage.png'),
  3: require('../assets/DoctorImage.png'),
  4: require('../assets/DoctorImage.png'),
  5: require('../assets/DoctorImage.png'),
  6: require('../assets/DoctorImage.png'),
  // add more here when you add new images
};

// Safe helper – if index not found, fallback to 1
export function getDoctorAvatar(index: number) {
  return doctorAvatars[index] || doctorAvatars[1];
}
