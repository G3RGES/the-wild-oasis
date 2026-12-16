import supabase, { supabaseUrl } from "./supabase";
import cabin001 from "../data/cabins/cabin-001.jpg";
import cabin002 from "../data/cabins/cabin-002.jpg";
import cabin003 from "../data/cabins/cabin-003.jpg";
import cabin004 from "../data/cabins/cabin-004.jpg";
import cabin005 from "../data/cabins/cabin-005.jpg";
import cabin006 from "../data/cabins/cabin-006.jpg";
import cabin007 from "../data/cabins/cabin-007.jpg";
import cabin008 from "../data/cabins/cabin-008.jpg";

// Serve the seeded cabin photos from the app bundle instead of Supabase
// Storage, whose free-tier egress limit (429) breaks the images.
const localCabinImages = {
  "cabin-001.jpg": cabin001,
  "cabin-002.jpg": cabin002,
  "cabin-003.jpg": cabin003,
  "cabin-004.jpg": cabin004,
  "cabin-005.jpg": cabin005,
  "cabin-006.jpg": cabin006,
  "cabin-007.jpg": cabin007,
  "cabin-008.jpg": cabin008,
};

function withLocalImage(cabin) {
  const fileName = cabin.image?.split("/").pop();
  return localCabinImages[fileName]
    ? { ...cabin, image: localCabinImages[fileName] }
    : cabin;
}

export async function getCabins() {
  const { data, error } = await supabase.from("cabins").select("*");

  if (error) {
    console.log(error);
    throw new Error("Cabins could not be retrieved");
  }

  return data.map(withLocalImage);
}

export async function deleteCabin(id) {
  const { data, error } = await supabase.from("cabins").delete().eq("id", id);

  if (error) {
    console.log(error);
    throw new Error("Cabin could not be deleted");
  }

  return data;
}

export async function createEditCabin(cabin, id) {
  const hasImagePath = cabin.image?.startsWith?.(supabaseUrl);
  const imageName = `${Date.now()}-${cabin.image.name}`.replaceAll("/", "");
  const imagePath = hasImagePath
    ? cabin.image
    : `${supabaseUrl}/storage/v1/object/public/cabin-images/${imageName}`;

  // https://rnfhyxtxtbsuxjhirwrp.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg
  //* 1. Create the cabin

  let query = supabase.from("cabins");

  //* A) CREATE
  if (!id) query = query.insert([{ ...cabin, image: imagePath }]);

  //* B)EDIT
  if (id) query = query.update({ ...cabin, image: imagePath }).eq("id", id);

  const { data, error } = await query.select().single();

  if (error) {
    console.log(error);
    throw new Error("Cabin could not be created");
  }

  //* 2. Upload the image
  if (hasImagePath) return data;

  const { error: storageError } = await supabase.storage
    .from("cabin-images")
    .upload(imageName, cabin.image);

  //* 3. If image upload fails, delete the cabin we just created to avoid having a cabin without an image

  if (storageError) {
    await supabase.from("cabins").delete().eq("id", data.id);
    console.log(storageError);
    throw new Error(
      "Cabin image could not be uploaded, and the cabin was not created",
    );
  }

  return data;
}
