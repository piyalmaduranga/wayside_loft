import { getRiskySupabaseClient } from "./supabaseRiskyClient";

export async function getAllRooms() {
  const supabase = getRiskySupabaseClient();
  let { data: rooms, error } = await supabase
    .from("rooms")
    .select("*")
    .eq("available", true)
    .order("id", { ascending: false });

  if (error) {
    console.log({ roomsError: error.message });
  }

  return rooms;
}

export async function getRoomById(idOrSlug) {
  const supabase = getRiskySupabaseClient();
  const isNumeric = /^\d+$/.test(idOrSlug);
  
  let query = supabase.from("rooms").select("*");
  if (isNumeric) {
    query = query.eq("id", parseInt(idOrSlug, 10));
  } else {
    query = query.eq("slug", idOrSlug).eq("available", true);
  }

  let { data: rooms, error } = await query;
  return rooms?.at(0);
}

export async function getRoomImages(id) {
  const supabase = getRiskySupabaseClient();
  let { data: room_images, error } = await supabase
    .from("room_images")
    .select("*")
    .eq("room_id", id);

  return room_images;
}

export async function filterRoomsByDate(
  start = "2024-09-21",
  end = "2024-09-27"
) {
  const supabase = getRiskySupabaseClient();
  let { data: reservations, error } = await supabase
    .from("reservations")
    .select("*")
    .eq("status", "confirmed")
    .or(
      `and(start_date.gte.${start},start_date.lte.${end}),and(end_date.gte.${start},end_date.lte.${end}),and(start_date.lte.${start}, end_date.gte.${end})`
    );

  if (error) {
    console.log(error);
  }

  const reservations_ids = reservations?.map((item) => item.room_id) ?? [];

  let query = supabase
    .from("rooms")
    .select("*")
    .eq("available", true)
    .order("id", { ascending: false });

  if (reservations_ids.length > 0) {
    query = query.not("id", "in", `(${reservations_ids.join(",")})`);
  }

  let { data: rooms, error: rooms_error } = await query;

  return rooms;
}

