"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// 1. READ + SEARCH: Mengambil seluruh kegiatan UKM dengan filter kata kunci (contains)
export async function getKegiatan(search?: string) {
  const keyword = (search || "").trim();

  return await prisma.kegiatanUkm.findMany({
    where: keyword
      ? {
          OR: [
            { title: { contains: keyword, mode: "insensitive" } },
            { ukmName: { contains: keyword, mode: "insensitive" } },
            { location: { contains: keyword, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { eventDate: "asc" },
  });
}

// 2. CREATE: Menambahkan agenda kegiatan UKM baru
export async function createKegiatan(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const ukmName = String(formData.get("ukmName") || "").trim();
  const location = String(formData.get("location") || "").trim();
  const quota = Number(formData.get("quota"));
  const eventDateRaw = String(formData.get("eventDate") || "").trim();
  const isOpen = formData.get("isOpen") === "on";

  if (!title || !ukmName || !location || !Number.isFinite(quota) || quota < 1 || !eventDateRaw) {
    return;
  }

  const eventDate = new Date(eventDateRaw);
  if (Number.isNaN(eventDate.getTime())) return;

  await prisma.kegiatanUkm.create({
    data: {
      title,
      ukmName,
      location,
      quota,
      isOpen,
      eventDate,
    },
  });

  revalidatePath("/");
}

// 3. UPDATE: Memperbarui data kegiatan UKM berdasarkan ID
export async function updateKegiatan(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const ukmName = String(formData.get("ukmName") || "").trim();
  const location = String(formData.get("location") || "").trim();
  const quota = Number(formData.get("quota"));
  const eventDateRaw = String(formData.get("eventDate") || "").trim();
  const isOpen = formData.get("isOpen") === "on";

  if (!id || !title || !ukmName || !location || !Number.isFinite(quota) || quota < 1 || !eventDateRaw) {
    return;
  }

  const eventDate = new Date(eventDateRaw);
  if (Number.isNaN(eventDate.getTime())) return;

  await prisma.kegiatanUkm.update({
    where: { id },
    data: {
      title,
      ukmName,
      location,
      quota,
      isOpen,
      eventDate,
    },
  });

  revalidatePath("/");
}

// 4. DELETE: Menghapus kegiatan UKM berdasarkan ID
export async function deleteKegiatan(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.kegiatanUkm.delete({
    where: { id },
  });

  revalidatePath("/");
}
