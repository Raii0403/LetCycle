/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT DATA
 */

// 1.1 IMPORT SECTION
import type { TpsLocation } from "@/types/location";

// 1.2 EXPORT DATA
// DATA DUMMY: nama, alamat, dan koordinat hanya contoh di sekitar Kota Malang, bukan tempat asli.
export const tpsLocations: TpsLocation[] = [
  {
    id: "melati",
    name: "Bank Sampah Melati",
    address: "Jl. Soekarno Hatta, Lowokwaru",
    latitude: -7.9425,
    longitude: 112.6205,
    wasteTypes: ["Plastik", "Kertas"],
    hours: "08.00 - 16.00",
  },
  {
    id: "sukamaju",
    name: "TPS 3R Sukamaju",
    address: "Jl. Kawi, Klojen",
    latitude: -7.9771,
    longitude: 112.624,
    wasteTypes: ["Plastik", "Kertas", "Logam"],
    hours: "07.00 - 17.00",
  },
  {
    id: "dinoyo",
    name: "Setor Yuk! Dinoyo",
    address: "Jl. MT Haryono, Dinoyo",
    latitude: -7.9396,
    longitude: 112.608,
    wasteTypes: ["Plastik"],
    hours: "09.00 - 15.30",
  },
  {
    id: "sawojajar",
    name: "Bank Sampah Sawojajar",
    address: "Jl. Danau Toba, Kedungkandang",
    latitude: -7.975,
    longitude: 112.658,
    wasteTypes: ["Kertas", "Logam", "Elektronik"],
    hours: "08.00 - 15.00",
  },
  {
    id: "sukun",
    name: "TPS Hijau Sukun",
    address: "Jl. S. Supriadi, Sukun",
    latitude: -7.997,
    longitude: 112.62,
    wasteTypes: ["Plastik", "Logam"],
    hours: "07.30 - 16.30",
  },
  {
    id: "blimbing",
    name: "Bank Sampah Blimbing Asri",
    address: "Jl. Ahmad Yani, Blimbing",
    latitude: -7.9345,
    longitude: 112.645,
    wasteTypes: ["Plastik", "Kertas", "Elektronik"],
    hours: "08.00 - 16.00",
  },
  {
    id: "tlogomas",
    name: "Sentra Daur Ulang Tlogomas",
    address: "Jl. Raya Tlogomas, Lowokwaru",
    latitude: -7.926,
    longitude: 112.599,
    wasteTypes: ["Plastik", "Elektronik"],
    hours: "09.00 - 17.00",
  },
];
