import sql from "better-sqlite3";
import slugify from "slugify";
import xss from "xss";
import fs from "node:fs";
import bcrypt from "bcryptjs";

const db = sql("meals.db");

export async function getMeals() {
  //throw new Error("Something went wrong");

  return db.prepare("SELECT * FROM meals").all();
}

export function getMeal(slug) {
  return db.prepare("SELECT * FROM meals WHERE slug = ?").get(slug);
}

export async function saveMeal(meal, userId) {
  const slugBase = slugify(meal.title, { lower: true });
  const uniqueSuffix = Date.now().toString(36);
  meal.instructions = xss(meal.instructions);
  meal.slug = `${slugBase}-${uniqueSuffix}`;
  const extension = meal.image.name.split(".").pop();
  const fileName = `${meal.slug}.${extension}`;

  const stream = fs.createWriteStream(`public/images/${fileName}`);
  const bufferedImage = await meal.image.arrayBuffer();

  meal.user_id = userId;

  stream.write(Buffer.from(bufferedImage), (error) => {
    if (error) {
      throw new Error("Saving image failed!");
    }
  });

  meal.image = `/images/${fileName}`;

  db.prepare(
    `
    INSERT INTO meals
    (title, summary, instructions, creator, creator_email, image, slug, user_id)
    VALUES (
      @title,
      @summary,
      @instructions,
      @creator,
      @creator_email,
      @image,
      @slug,
      @user_id
    )
    `,
  ).run(meal);
}

export function saveUser(user) {
  // 1. Hash the password before saving
  const hashedPassword = bcrypt.hashSync(user.password, 10);

  try {
    // 2. Prepare and execute the insert
    const result = db
      .prepare(
        `
      INSERT INTO users (name, email, password)
      VALUES (?, ?, ?)
    `,
      )
      .run(user.name, user.email, hashedPassword);

    return { success: true, userId: result.lastInsertRowid };
  } catch (error) {
    // 3. Handle duplicate email (SQLITE_CONSTRAINT)
    if (error.code === "SQLITE_CONSTRAINT") {
      throw new Error("This email is already registered.");
    }
    throw new Error("Failed to create user.");
  }
}

export async function updateMeal(slug, updatedMeal, userId) {
  const existingMeal = getMeal(slug);

  // Check if meal exists AND if the logged-in user is the owner
  if (!existingMeal || existingMeal.user_id !== userId) {
    throw new Error("Not authorized or meal not found.");
  }

  let imagePath = existingMeal.image;

  if (updatedMeal.image && updatedMeal.image.size > 0) {
    const oldPath = `public${existingMeal.image}`;
    if (fs.existsSync(oldPath)) {
      fs.unlinkSync(oldPath);
    }

    const extension = updatedMeal.image.name.split(".").pop();
    const fileName = `${slug}-${Date.now().toString(36)}.${extension}`;
    const stream = fs.createWriteStream(`public/images/${fileName}`);
    const bufferedImage = await updatedMeal.image.arrayBuffer();
    stream.write(Buffer.from(bufferedImage), (error) => {
      if (error) throw new Error("Saving image failed!");
    });

    imagePath = `/images/${fileName}`;
  }

  const finalDataMeal = {
    title: updatedMeal.title,
    summary: updatedMeal.summary,
    instructions: xss(updatedMeal.instructions),
    creator: updatedMeal.creator,
    creator_email: updatedMeal.creator_email,
    image: imagePath, // This is now a STRING, which SQLite likes
    user_id: userId,
  };

  db.prepare(
    `
    UPDATE meals
    SET title = @title,
        summary = @summary,
        instructions = @instructions,
        image = @image
    WHERE slug = ? AND user_id = @user_id
  `,
  ).run(finalDataMeal, slug);
}

export async function deleteMeal(slug, userId) {
  const meal = db
    .prepare("SELECT * FROM meals WHERE slug = ? AND user_id = ?")
    .get(slug, userId);

  if (!meal) throw new Error("Meal not found.");

  const imagePath = `public${meal.image}`;
  if (fs.existsSync(imagePath)) {
    fs.unlinkSync(imagePath);
  }

  db.prepare("DELETE FROM meals WHERE slug = ? AND user_id = ?").run(
    slug,
    userId,
  );
}
